// Tests how the components behave in a real browser: a real mouse and keyboard, real
// frames and real focus, against the built site's test benches (app/test). Each file in
// tests/behaviour lists cases; a case runs in the page and records checks, and any check
// that fails, or any error the page throws, fails the run.
//
// Run `npx next build` first. Needs Edge or Chrome; set BROWSER to its path if it isn't found.
//   npm run behaviour:test            every component
//   npm run behaviour:test -- menu    one file
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const base = join(import.meta.dirname, "..");
const only = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () =>
  new Promise((resolve) => {
    const s = createServer().listen(0, () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });

let ws;
const browserPath = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p) => p && existsSync(p));
if (!browserPath) {
  console.error("No Edge or Chrome found. Set BROWSER to the browser's path.");
  process.exit(1);
}
if (!existsSync(join(base, ".next/BUILD_ID"))) {
  console.error("No build found. Run: npx next build");
  process.exit(1);
}

/* ---------- The built site ---------- */
const sitePort = await freePort();
const site = spawn(process.execPath, [join(base, "node_modules/next/dist/bin/next"), "start", "-p", String(sitePort)], { cwd: base, stdio: "ignore" });
const origin = `http://127.0.0.1:${sitePort}`;
for (let i = 0; i < 100; i++) {
  try {
    if ((await fetch(`${origin}/test/menu`)).ok) break;
  } catch {}
  await wait(200);
}

/* ---------- The browser, driven over the DevTools protocol ---------- */
const profile = mkdtempSync(join(tmpdir(), "behaviour-"));
const debugPort = await freePort();
const browser = spawn(
  browserPath,
  ["--headless=new", `--remote-debugging-port=${debugPort}`, `--user-data-dir=${profile}`, "--no-first-run", "--disable-extensions", "about:blank"],
  { stdio: "ignore" },
);
let target;
for (let i = 0; i < 100 && !target; i++) {
  await wait(200);
  try {
    target = (await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()).find((t) => t.type === "page");
  } catch {}
}
if (!target) {
  console.error("The browser didn't start.");
  finish(1);
}
ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const n = ++id;
    pending.set(n, resolve);
    ws.send(JSON.stringify({ id: n, method, params }));
  });
let pageErrors = [];
let loaded = () => {};
ws.addEventListener("message", (event) => {
  const m = JSON.parse(event.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  }
  if (m.method === "Page.loadEventFired") loaded();
  if (m.method === "Runtime.exceptionThrown")
    pageErrors.push((m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text).split("\n")[0]);
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error")
    pageErrors.push(
      m.params.args
        .map((a) => a.value ?? a.description)
        .join(" ")
        .slice(0, 200),
    );
  // The page's helpers call these to use the real mouse and keyboard (trusted events).
  if (m.method === "Runtime.bindingCalled" && m.params.name === "__mouse") {
    const { x, y, type = "mouseMoved", button = "none" } = JSON.parse(m.params.payload);
    send("Input.dispatchMouseEvent", { type, x, y, button, buttons: button === "left" ? 1 : 0, clickCount: type === "mouseMoved" ? 0 : 1 });
  }
  if (m.method === "Runtime.bindingCalled" && m.params.name === "__touch") {
    const { x, y } = JSON.parse(m.params.payload);
    send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] }).then(() =>
      send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }),
    );
  }
  if (m.method === "Runtime.bindingCalled" && m.params.name === "__key") {
    const { key, code, keyCode, shift, ctrl } = JSON.parse(m.params.payload);
    const modifiers = (shift ? 8 : 0) | (ctrl ? 2 : 0);
    // Keys that type something go down with their text, as a keyboard sends them, so Enter clicks a button.
    const text = key === "Enter" ? "\r" : key.length === 1 ? key : undefined;
    send("Input.dispatchKeyEvent", {
      type: text ? "keyDown" : "rawKeyDown",
      key,
      code,
      text,
      modifiers,
      windowsVirtualKeyCode: keyCode,
      nativeVirtualKeyCode: keyCode,
    });
    send("Input.dispatchKeyEvent", { type: "keyUp", key, code, modifiers, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode });
  }
});
await send("Page.enable");
await send("Runtime.enable");
await send("Runtime.addBinding", { name: "__mouse" });
await send("Runtime.addBinding", { name: "__key" });
await send("Runtime.addBinding", { name: "__touch" });

/** What every case gets in the page as `t`: input, waiting, measuring and checks. */
const helpers = `(() => {
  const keys = { Enter: ["Enter", 13], Escape: ["Escape", 27], Tab: ["Tab", 9], " ": ["Space", 32], ArrowUp: ["ArrowUp", 38], ArrowDown: ["ArrowDown", 40],
    ArrowLeft: ["ArrowLeft", 37], ArrowRight: ["ArrowRight", 39], Home: ["Home", 36], End: ["End", 35], F8: ["F8", 119], Backspace: ["Backspace", 8] };
  const t = {
    checks: [],
    check(label, ok, detail) { t.checks.push([label, !!ok, detail === undefined ? "" : JSON.stringify(detail)]); },
    near: (a, b, by = 1) => Math.abs(a - b) <= by,
    wait: (ms) => new Promise((r) => setTimeout(r, ms)),
    frame: () => new Promise((r) => requestAnimationFrame(() => r())),
    async until(fn, ms = 2000) { const end = performance.now() + ms; while (performance.now() < end) { const v = fn(); if (v) return v; await t.wait(16); } return fn(); },
    q: (s, root = document) => root.querySelector(s),
    qa: (s, root = document) => [...root.querySelectorAll(s)],
    byText: (s, text, root = document) => [...root.querySelectorAll(s)].find((e) => e.textContent.trim().startsWith(text)),
    rect(el) { const b = el.getBoundingClientRect(); return { left: b.left, top: b.top, right: b.right, bottom: b.bottom, width: b.width, height: b.height }; },
    active() { const a = document.activeElement; return a?.getAttribute("aria-label") || (a?.textContent || a?.tagName || "").trim().slice(0, 30); },
    async move(x, y) { window.__mouse(JSON.stringify({ x, y })); await t.wait(30); },
    async click(el, at) {
      const b = el.getBoundingClientRect(); const x = at?.x ?? b.left + b.width / 2, y = at?.y ?? b.top + b.height / 2;
      window.__mouse(JSON.stringify({ x, y })); window.__mouse(JSON.stringify({ x, y, type: "mousePressed", button: "left" }));
      window.__mouse(JSON.stringify({ x, y, type: "mouseReleased", button: "left" })); await t.wait(120);
    },
    async drag(x, y, dx, dy, steps = 8) {
      window.__mouse(JSON.stringify({ x, y })); window.__mouse(JSON.stringify({ x, y, type: "mousePressed", button: "left" }));
      for (let i = 1; i <= steps; i++) { window.__mouse(JSON.stringify({ x: x + (dx * i) / steps, y: y + (dy * i) / steps, button: "left" })); await t.wait(30); }
      window.__mouse(JSON.stringify({ x: x + dx, y: y + dy, type: "mouseReleased", button: "left" })); await t.wait(60);
    },
    async tap(el) { const b = el.getBoundingClientRect(); window.__touch(JSON.stringify({ x: b.left + b.width / 2, y: b.top + b.height / 2 })); await t.wait(120); },
    async press(key, { shift = false, ctrl = false } = {}) {
      const [code, keyCode] = keys[key] ?? ["Key" + key.toUpperCase(), key.toUpperCase().charCodeAt(0)];
      window.__key(JSON.stringify({ key, code, keyCode, shift, ctrl })); await t.wait(90);
    },
    /** How visible it is: its opacity through every element that holds it. */
    seen(el) { let o = 1; for (let p = el; p && p !== document.documentElement; p = p.parentElement) o *= +getComputedStyle(p).opacity; return o; },
    /** Opacity, scale and movement, for a frame of an animation: from transform (Motion) and from scale and translate (the CSS roles). */
    look(el) {
      const s = getComputedStyle(el); const m = s.transform === "none" ? null : new DOMMatrix(s.transform);
      const scale = s.scale === "none" ? 1 : parseFloat(s.scale); const [tx = 0, ty = 0] = s.translate === "none" ? [] : s.translate.split(" ").map(parseFloat);
      return { opacity: +s.opacity, scale: (m ? m.a : 1) * scale, x: (m ? m.e : 0) + tx, y: (m ? m.f : 0) + ty };
    },
  };
  window.t = t;
})()`;

async function runCase(file, c) {
  const { width = 1280, height = 800, reduce = false } = c;
  const mobile = width < 768;
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
  // Touch goes off without a touch-point count: switched off with maxTouchPoints 0, the browser
  // keeps (pointer: coarse) matching, and a desktop case after a phone one sees a phone's input text.
  await send("Emulation.setTouchEmulationEnabled", mobile ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: reduce ? "reduce" : "no-preference" }] });
  await send("Browser.grantPermissions", { origin, permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"] });
  // The page acts as if its window has focus, so leaving a field fires blur as it does for a person.
  await send("Emulation.setFocusEmulationEnabled", { enabled: true });
  pageErrors = [];
  const ready = new Promise((r) => (loaded = r));
  await send("Page.navigate", { url: `${origin}${c.path}` });
  await ready;
  await send("Runtime.evaluate", { expression: `document.fonts.ready.then(() => new Promise((r) => setTimeout(r, 400)))`, awaitPromise: true });
  await send("Runtime.evaluate", { expression: helpers });
  const res = await send("Runtime.evaluate", {
    expression: `(${c.run.toString()})(window.t).then(() => window.t.checks)`,
    awaitPromise: true,
    returnByValue: true,
  });
  const thrown = res.result?.exceptionDetails;
  const value = res.result?.result?.value;
  const checks = Array.isArray(value) ? value : [];
  if (thrown) checks.push(["the case ran to the end", false, (thrown.exception?.description ?? thrown.text).split("\n").slice(0, 2).join(" ")]);
  for (const e of pageErrors) checks.push(["no errors in the page", false, e]);
  return checks;
}

/* ---------- The cases ---------- */
const dir = join(base, "tests/behaviour");
const files = readdirSync(dir).filter((f) => f.endsWith(".mjs") && (!only.length || only.includes(f.replace(/\.mjs$/, ""))));
let failed = 0;
let passed = 0;
const started = performance.now();
for (const file of files) {
  const cases = (await import(pathToFileURL(join(dir, file)).href)).default;
  console.log(`\n${file.replace(/\.mjs$/, "")}`);
  for (const c of cases) {
    const checks = await runCase(file, c);
    const bad = checks.filter(([, ok]) => !ok);
    passed += checks.length - bad.length;
    failed += bad.length;
    console.log(`  ${bad.length ? "✗" : "✓"} ${c.name} (${checks.length} checks)`);
    for (const [label, , detail] of bad) console.log(`      ✗ ${label}${detail ? `: ${detail}` : ""}`);
  }
}
console.log(`\n${passed} checks passed, ${failed} failed, in ${((performance.now() - started) / 1000).toFixed(0)}s.`);
finish(failed ? 1 : 0);

function finish(code) {
  try {
    ws?.close();
  } catch {}
  // Edge and Next each start a tree of processes; ending only the first leaves the rest running.
  for (const child of [browser, site]) {
    if (!child?.pid) continue;
    if (process.platform === "win32") spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    else child.kill("SIGTERM");
  }
  setTimeout(() => {
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {}
    process.exit(code);
  }, 500);
}
