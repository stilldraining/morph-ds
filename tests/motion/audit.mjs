// The motion audit: plays every change each stage can make in a headless Edge (which draws
// real frames), samples every element every frame (sampler.js) and judges each change against
// the motion rules (judge.mjs). Each finding gets a filmstrip of the change.
//
//   node tests/motion/audit.mjs --url http://localhost:4402/stages.html [--only sidebar,button] [--out dir] [--quick] [--phone]
//
// --phone plays each stage's phone steps (live.mjs) on a 390px touch screen: sheets from the bottom,
// dragging, the sidebar as a sheet.
//
// Paths, for each stage: every dock option from every other; the same with the other controls
// on their last option; the state stepper forward and back; switches on and off; a sweep of the
// pointer across each control; a change reversed mid-move; the tools; the live steps in live.mjs;
// and the in-use changes again under reduced motion. All under the stage's Slow motion, where it
// has it, so fast motion is sampled finely; thresholds are in real time.
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { isAllowed, judge } from "./judge.mjs";
import { live } from "./live.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const arg = (name, fallback) => (process.argv.includes(`--${name}`) ? process.argv[process.argv.indexOf(`--${name}`) + 1] : fallback);
const url = arg("url", "http://localhost:4402/stages.html");
const out = arg("out", join(tmpdir(), "motion-audit"));
const quick = process.argv.includes("--quick");
const phone = process.argv.includes("--phone");
const [W, H] = phone ? [390, 844] : [1440, 1000];
// Every allowed exception says why, or the audit won't run: a flag isn't silenced without a reason.
for (const [stage, cfg] of Object.entries(live))
  for (const a of cfg.allow ?? []) if (!a.because) throw new Error(`live.mjs: ${stage} allows "${a.rule}" without a reason (because)`);
const only = arg("only", "")?.split(",").filter(Boolean);
const slugs = only.length ? only : Object.keys(live);
mkdirSync(join(out, "shots"), { recursive: true });

/* ---------- The browser ---------- */
const profile = mkdtempSync(join(tmpdir(), "motion-"));
const port = 9300 + Math.floor(Math.random() * 600);
const edge = spawn("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--disable-extensions",
  "--disable-background-timer-throttling",
  "--disable-renderer-backgrounding",
  "about:blank",
]);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await wait(200);
  try {
    target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
  } catch {}
}
if (!target) throw new Error("Edge didn't start");
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let n = 0;
const pending = new Map();
const errors = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  }
  if (m.method === "Runtime.exceptionThrown") errors.push((m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text).split("\n")[0]);
});
const send = (method, params = {}) =>
  new Promise((r) => {
    const i = ++n;
    pending.set(i, r);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const evaluate = async (expression) => {
  const res = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (res.result?.exceptionDetails)
    throw new Error(`${expression.slice(0, 80)}: ${res.result.exceptionDetails.exception?.description ?? res.result.exceptionDetails.text}`);
  return res.result?.result?.value;
};
const close = () => {
  ws.close();
  spawnSync("taskkill", ["/PID", String(edge.pid), "/T", "/F"]);
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {}
};
process.on("exit", close);

await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: phone });
if (phone) await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
await send("Emulation.setFocusEmulationEnabled", { enabled: true });
await send("Page.enable");
await send("Runtime.enable");
await send("Browser.grantPermissions", { origin: new URL(url).origin, permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"] });
const sampler = readFileSync(join(here, "sampler.js"), "utf8");
const load = async () => {
  await send("Page.navigate", { url });
  await wait(3500);
  await evaluate(sampler);
  // A reload starts the sampler afresh: it keeps watching the stage's popups as it was told to.
  if (slug) await evaluate(`__audit.keepLayers = ${!!live[slug]?.keepLayers}`);
};

/* ---------- Input, as a person gives it ---------- */
let pointer = { x: 5, y: 5 };
const move = async (x, y, steps = 6) => {
  for (let i = 1; i <= steps; i++) {
    const p = { x: pointer.x + ((x - pointer.x) * i) / steps, y: pointer.y + ((y - pointer.y) * i) / steps };
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...p, button: "none" });
  }
  pointer = { x, y };
};
const find = (spec) => evaluate(`__audit.find(${JSON.stringify(spec)})`);
const keys = { Escape: 27, Tab: 9, Enter: 13 };
/** Moves the frozen clock on by ms, 16ms a frame; while recording, samples (and now and then shoots) each frame. */
let recording = null;
const signature = (els) =>
  els.map((e) => `${e.id}:${Math.round(e.x)},${Math.round(e.y)},${Math.round(e.w)},${Math.round(e.h)},${e.o.toFixed(2)},${e.c}`).join(";");
async function tick(ms) {
  for (let t = 0; t < ms; t += 16) {
    if (!recording) {
      await evaluate("__auditClock.step(16)");
      continue;
    }
    const f = await evaluate("__auditClock.step(16).then(() => ({ els: __audit.sample(), chrome: __audit.chrome() }))");
    recording.t += 16;
    recording.frames.push({ t: recording.t, ...f });
    if (recording.frames.length % 4 === 1 && recording.shots.length < 18) {
      const box = await evaluate("__audit.box()");
      const clip = {
        x: Math.max(0, box.x - 8),
        y: Math.max(0, box.y - 8),
        width: Math.min(W, box.width + 16),
        height: Math.min(H, box.height + 16),
        scale: 0.75,
      };
      const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 70, clip });
      recording.shots.push({ t: recording.t, data: shot.result.data });
    }
  }
}
const act = async (steps) => {
  for (const s of steps) {
    // A wait moves the frozen clock on as well as real time, so timers (a tooltip's delay) and motion both run.
    if (s.wait) await Promise.all([wait(s.wait), tick(s.wait)]);
    else if (s.leave) await move(5, 5, 4);
    else if (s.down) await send("Input.dispatchMouseEvent", { type: "mousePressed", ...pointer, button: "left", clickCount: 1 });
    else if (s.up) await send("Input.dispatchMouseEvent", { type: "mouseReleased", ...pointer, button: "left", clickCount: 1 });
    else if (s.key) {
      const k = { key: s.key, code: s.key, windowsVirtualKeyCode: keys[s.key], nativeVirtualKeyCode: keys[s.key] };
      await send("Input.dispatchKeyEvent", { type: "rawKeyDown", ...k });
      await send("Input.dispatchKeyEvent", { type: "keyUp", ...k });
    } else if (s.type) for (const ch of s.type) await send("Input.dispatchKeyEvent", { type: "char", text: ch });
    else if (s.wheel) await send("Input.dispatchMouseEvent", { type: "mouseWheel", ...pointer, deltaX: 0, deltaY: s.wheel });
    else if (s.drag) {
      // Press on it, move by `by` a few pixels a frame with the button held, and let go.
      const at = await find(s.drag);
      if (!at) throw new Error(`no ${JSON.stringify(s.drag)}`);
      await move(at.x, at.y);
      await send("Input.dispatchMouseEvent", { type: "mousePressed", ...pointer, button: "left", clickCount: 1 });
      const n = s.frames ?? 12;
      const from = { ...pointer };
      for (let i = 1; i <= n; i++) {
        pointer = { x: from.x + ((s.by.x ?? 0) * i) / n, y: from.y + ((s.by.y ?? 0) * i) / n };
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...pointer, button: "left", buttons: 1 });
        await tick(16);
      }
      await send("Input.dispatchMouseEvent", { type: "mouseReleased", ...pointer, button: "left", clickCount: 1 });
    } else {
      const spec = s.hover ?? s.click;
      const at = await find(spec);
      if (!at) throw new Error(`no ${JSON.stringify(spec)}`);
      await move(at.x, at.y);
      if (s.click) {
        await send("Input.dispatchMouseEvent", { type: "mousePressed", x: at.x, y: at.y, button: "left", clickCount: 1 });
        await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: at.x, y: at.y, button: "left", clickCount: 1 });
        if (s.click.within === "dock" || s.click.within === "rail") await move(5, 5, 2);
      }
    }
  }
};

/* ---------- One change, judged ---------- */
let reduced = false;
// Reduced motion from the device's own setting (prefers-reduced-motion), not the stage's switch.
let device = false;
let instant = [];
let slug = "";
const findings = [];
const settle = () => tick(1200);
let shotIndex = 0;

/** Plays one change on the frozen clock, frame by frame, until nothing has moved for 20 frames. */
async function change(name, steps, { inUse = false, setup = [] } = {}) {
  try {
    await act(setup);
    await settle();
    // The pass's reduced motion must really be what the stage has, or the change is judged wrongly.
    const rm = await find({ within: "rail", sel: "button", label: "Reduced motion" });
    const want = reduced && !device;
    if (rm && (rm.pressed === "true") !== want)
      throw new Error(`the Reduced motion switch was ${rm.pressed === "true" ? "on" : "off"}; this pass needs it ${want ? "on" : "off"}`);
    recording = { t: 0, frames: [], shots: [] };
    recording.frames.push({ t: 0, els: await evaluate("__audit.sample()"), chrome: await evaluate("__audit.chrome()") });
    await act(steps);
    let still = 0;
    for (let i = 0; i < 220; i++) {
      await tick(16);
      const fs = recording.frames;
      still = signature(fs.at(-1).els) === signature(fs.at(-2).els) ? still + 1 : 0;
      if (fs.length > 30 && still >= 20) break;
    }
    const { frames, shots } = recording;
    recording = null;
    const path = /reversed/.test(name) ? "reversed" : /sweeps across/.test(name) ? "sweep" : /arrive and stack/.test(name) ? "sequence" : "direct";
    const found = judge(frames, { slow: 1, inUse, reduced, instant, path, allow: live[slug]?.allow ?? [], change: name });
    if (found.length) {
      const files = shots.map((s) => {
        const file = `${++shotIndex}.jpg`;
        writeFileSync(join(out, "shots", file), Buffer.from(s.data, "base64"));
        return { file, t: s.t };
      });
      // The parts' visibility and edges over time, for the review's charts.
      const ids = [...new Set(frames.flatMap((f) => f.els.map((e) => e.id)))];
      const series = ids.map((id) => ({
        id,
        d: frames.flatMap((f) => f.els.filter((e) => e.id === id))[0]?.d,
        v: frames.map((f) => f.els.find((e) => e.id === id)?.v ?? 0),
        x: frames.map((f) => f.els.find((e) => e.id === id)?.x ?? null),
        w: frames.map((f) => f.els.find((e) => e.id === id)?.w ?? null),
      }));
      findings.push({
        stage: slug,
        change: name + (device ? " (device reduced motion)" : reduced ? " (reduced motion)" : ""),
        found,
        inUse,
        shots: files,
        t: frames.map((f) => f.t),
        series,
      });
    }
    process.stdout.write(found.length ? "x" : ".");
    return found;
  } catch (e) {
    recording = null;
    findings.push({ stage: slug, change: name, found: [{ rule: "script", what: String(e.message).slice(0, 200), detail: "", count: 1 }] });
    process.stdout.write("!");
    await act([{ leave: true }, { key: "Escape" }]).catch(() => {});
    return [];
  }
}

/* ---------- The stage's own controls ---------- */
const tool = async (label) => {
  const at = await find({ within: "rail", sel: "button", label });
  if (!at) return false;
  await act([{ click: { within: "rail", sel: "button", label } }]);
  await tick(300);
  return true;
};
async function reset() {
  if (await find({ within: "rail", sel: "button", label: "Reset" })) {
    await tool("Reset");
    await wait(900);
  } else {
    await load();
    await evaluate(`__audit.use(${JSON.stringify(slug)})`);
    await evaluate("__auditClock.freeze()");
  }
  // Reset turns every tool off: put reduced motion back if this pass needs it, and let things settle.
  await setTool("Reduced motion", reduced && !device);
  await settle();
}
/** Sets a rail tool on or off (clicking only if it isn't already) and confirms it took. */
async function setTool(label, on) {
  const at = await find({ within: "rail", sel: "button", label });
  if (!at) return false;
  // Clicked again if a click didn't take (a tooltip or a pointer still pressed from the last change).
  let now = at;
  for (let i = 0; i < 3 && (now?.pressed === "true") !== on; i++) {
    await act([{ leave: true }, { key: "Escape" }]);
    await wait(200);
    await tool(label);
    now = await find({ within: "rail", sel: "button", label });
  }
  if ((now?.pressed === "true") !== on) throw new Error(`the ${label} tool wouldn't turn ${on ? "on" : "off"} (aria-pressed: ${now?.pressed})`);
  return true;
}
const controls = () => evaluate("__audit.controls()");
const choose = (control, option) => act([{ click: { within: "dock", sel: `[role=radiogroup][aria-label="${control}"] [role=radio]`, nth: option } }]);

/* ---------- Every path, for one stage ---------- */
async function audit() {
  const cfg = live[slug] ?? { steps: [] };
  instant = cfg.instant ?? [];
  await evaluate(`__audit.keepLayers = ${!!cfg.keepLayers}`);
  await reset();
  const start = await controls();
  const radios = start.filter((c) => c.kind === "radio");

  {
    // Every option from every other, then the same with the other controls on their last option.
    // Under reduced motion, only the changes that happen in use (State).
    for (const pass of quick || reduced ? ["default"] : ["default", "others last"]) {
      for (const c of reduced ? radios.filter((r) => r.name === "State") : radios) {
        if (pass === "others last" && radios.length < 2) continue;
        for (let a = 0; a < c.options.length; a++)
          for (let b = 0; b < c.options.length; b++) {
            if (a === b) continue;
            const setup = async () => {
              await reset();
              if (pass === "others last") for (const o of radios) if (o.name !== c.name) await choose(o.name, o.options.length - 1);
              await choose(c.name, a);
            };
            await setup();
            await change(
              `${c.name}: ${c.options[a]} → ${c.options[b]}${pass === "default" ? "" : " (others on their last)"}`,
              [{ click: { within: "dock", sel: `[role=radiogroup][aria-label="${c.name}"] [role=radio]`, nth: b } }],
              {
                inUse: c.name === "State",
              },
            );
          }
      }
    }
    // A sweep of the pointer across each control (pointing previews a choice), then away.
    for (const c of reduced ? [] : radios) {
      await reset();
      const sweep = c.options.map((_, i) => ({ hover: { within: "dock", sel: `[role=radiogroup][aria-label="${c.name}"] [role=radio]`, nth: i } }));
      await change(`${c.name}: the pointer sweeps across`, [...sweep.flatMap((s) => [s, { wait: 60 }]), { leave: true }]);
      // Reversed mid-move: choose the second, then the first again before it settles.
      if (c.options.length > 1) {
        await reset();
        await change(
          `${c.name}: ${c.options[1]}, reversed mid-move`,
          [
            { click: { within: "dock", sel: `[role=radiogroup][aria-label="${c.name}"] [role=radio]`, nth: 1 } },
            { wait: 120 },
            { click: { within: "dock", sel: `[role=radiogroup][aria-label="${c.name}"] [role=radio]`, nth: 0 } },
          ],
          { inUse: c.name === "State" },
        );
      }
    }
    // The tools that change the component's surroundings.
    for (const t of reduced ? [] : ["Tap area", "Narrow"]) {
      await reset();
      if (!(await find({ within: "rail", sel: "button", label: t }))) continue;
      await change(`tool ${t} on`, [{ click: { within: "rail", sel: "button", label: t } }]);
      await change(`tool ${t} off`, [{ click: { within: "rail", sel: "button", label: t } }]);
    }
  }
  // The state stepper, forward through every state and back.
  for (const c of start.filter((c) => c.kind === "stepper")) {
    await reset();
    for (const dir of ["Next", "Previous"]) {
      for (let i = 0; i < 9; i++) {
        const before = (await controls()).find((x) => x.name === c.name).current;
        const step = { click: { within: "dock", sel: `[role=group][aria-label="${c.name}"] button[aria-label^="${dir}"]` } };
        await change(`${c.name}: ${before} → ${dir.toLowerCase()}`, [step], { inUse: c.name === "State" });
        const now = (await controls()).find((x) => x.name === c.name).current;
        for (const f of findings.filter((f) => f.change.startsWith(`${c.name}: ${before} → ${dir.toLowerCase()}`))) {
          f.change = f.change.replace(`→ ${dir.toLowerCase()}`, `→ ${now}`);
          // Disabled and read-only are set by the app, not reached by a hand, so they may change colour at once.
          if (/Disabled|Read-only/.test(`${before} ${now}`)) f.found = f.found.filter((x) => x.rule !== "snap");
          // Judged before the state it reached was known: what live.mjs allows for that state applies too.
          f.found = f.found.filter((x) => !isAllowed(live[slug]?.allow ?? [], { rule: x.rule, what: x.what, change: f.change, reduced }));
        }
        for (let i = findings.length - 1; i >= 0; i--) if (!findings[i].found.length) findings.splice(i, 1);
        if (now === c.current) break;
      }
    }
  }
  // Switches, on and off, from each state that has one.
  for (const state of radios.filter((c) => c.name === "State")) {
    for (let a = 0; a < state.options.length; a++) {
      await reset();
      await choose(state.name, a);
      await settle();
      for (const sw of (await controls()).filter((c) => c.kind === "switch")) {
        const spec = { within: "dock", sel: `[role=switch][data-toggle="${sw.toggle}"]` };
        await change(`${state.options[a]}: ${sw.name} on`, [{ click: spec }], { inUse: true });
        await change(`${state.options[a]}: ${sw.name} off`, [{ click: spec }], { inUse: true });
      }
    }
  }
  // What the component does in use, and each step that can be undone, undone before it settles
  // ("Everything can be interrupted").
  for (const step of (phone ? cfg.phone : cfg.steps) ?? []) {
    const runs = [[step.name, step.act]];
    if (step.undo) runs.push([`${step.name}, reversed mid-move`, [...step.act, { wait: 120 }, ...step.undo]]);
    for (const [name, steps] of runs) {
      await reset();
      try {
        await change(name, steps, { inUse: true, setup: step.setup ?? [] });
      } catch (e) {
        findings.push({ stage: slug, change: name, found: [{ rule: "script", what: String(e.message).slice(0, 160), detail: "" }], steps: [] });
      }
      await act([{ leave: true }, { key: "Escape" }]);
    }
  }
}

/* ---------- Run ---------- */
await load();
for (const s of slugs) {
  slug = s;
  if (!(await evaluate(`__audit.use(${JSON.stringify(s)})`))) {
    console.log(`\n${s}: no stage`);
    continue;
  }
  process.stdout.write(`\n${s} `);
  await evaluate("__auditClock.freeze()");
  reduced = false;
  try {
    await audit();
  } catch (e) {
    findings.push({ stage: s, change: "the run", found: [{ rule: "script", what: String(e.message).slice(0, 200), detail: "", count: 1 }] });
  }
  // The in-use changes again, under reduced motion.
  reduced = true;
  if (await find({ within: "rail", sel: "button", label: "Reduced motion" }))
    try {
      await audit();
    } catch (e) {
      findings.push({ stage: s, change: "the reduced-motion run", found: [{ rule: "script", what: String(e.message).slice(0, 200), detail: "", count: 1 }] });
    }
  // And under the device's own setting, as people with Reduce Motion on get it.
  device = true;
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await load();
  await evaluate(`__audit.use(${JSON.stringify(s)})`);
  await evaluate("__auditClock.freeze()");
  try {
    await audit();
  } catch (e) {
    findings.push({
      stage: s,
      change: "the device reduced-motion run",
      found: [{ rule: "script", what: String(e.message).slice(0, 200), detail: "", count: 1 }],
    });
  }
  await send("Emulation.setEmulatedMedia", { features: [] });
  device = false;
  reduced = false;
  await reset();
  await load();
}
console.log(`\n${findings.length} changes with findings.`);
writeFileSync(join(out, "findings.json"), JSON.stringify({ url, at: new Date().toISOString(), findings, errors }, null, 1));
console.log(`Wrote ${join(out, "findings.json")}`);
close();
process.exit(0);
