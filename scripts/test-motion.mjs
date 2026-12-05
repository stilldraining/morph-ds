// The motion audit as a test: every change the named components can make, played frame by frame on
// a frozen clock and judged against the motion rules (tests/motion). It serves the built site
// itself, like behaviour:test, so run `npx next build` first.
//
//   npm run motion:test                      every component (about 20 minutes)
//   npm run motion:test -- sidebar sheet     just these, with where they meet others and on phones
//
// For each named component: its stage on /stages; the compositions on /stages/compose that use it;
// and its phone steps on a 390px touch screen. It fails if any change breaks a rule, and writes a
// review page of the failures (tests/motion/report.mjs) for a person to watch.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { live } from "../tests/motion/live.mjs";

const base = join(import.meta.dirname, "..");
const named = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const stages = Object.keys(live).filter((s) => !s.startsWith("compose-"));
for (const n of named) if (!stages.includes(n)) throw new Error(`no stage "${n}" in tests/motion/live.mjs`);
const want = named.length ? named : stages;
const compose = Object.entries(live)
  .filter(([s, cfg]) => s.startsWith("compose-") && cfg.uses?.some((u) => want.includes(u)))
  .map(([s]) => s);
const phone = want.filter((s) => live[s].phone?.length);

const port = await new Promise((resolve) => {
  const s = createServer().listen(0, () => {
    const { port } = s.address();
    s.close(() => resolve(port));
  });
});
const site = spawn(process.execPath, [join(base, "node_modules/next/dist/bin/next"), "start", "-p", String(port)], { cwd: base, stdio: "ignore" });
const stop = () => spawnSync("taskkill", ["/PID", String(site.pid), "/T", "/F"], { stdio: "ignore" }) && site.kill();
process.on("exit", stop);
for (let i = 0; i < 60; i++) {
  try {
    if ((await fetch(`http://localhost:${port}/stages`)).ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 500));
}

const out = join(tmpdir(), `motion-test-${Date.now()}`);
const runs = [
  { name: "stages", url: `/stages`, only: want, args: [] },
  { name: "compose", url: `/stages/compose`, only: compose, args: [] },
  { name: "phone", url: `/stages`, only: phone, args: ["--phone"] },
].filter((r) => r.only.length);
const findings = [];
for (const r of runs) {
  console.log(`\n${r.name}: ${r.only.join(", ")}`);
  const dir = join(out, r.name);
  spawnSync(
    process.execPath,
    [join(base, "tests/motion/audit.mjs"), "--url", `http://localhost:${port}${r.url}`, "--only", r.only.join(","), "--out", dir, ...r.args],
    {
      cwd: base,
      stdio: "inherit",
    },
  );
  const file = join(dir, "findings.json");
  if (!existsSync(file)) findings.push({ stage: r.name, change: "the run", found: [{ rule: "script", what: "the audit didn't finish" }] });
  else findings.push(...JSON.parse(readFileSync(file, "utf8")).findings.map((f) => ({ ...f, run: r.name })));
}

stop();
if (!findings.length) {
  console.log(`\nMotion test: every change of ${want.length} components passed.`);
  process.exit(0);
}
console.error(`\nMotion test: ${findings.length} changes broke a rule.`);
for (const f of findings) console.error(`  ${f.run} · ${f.stage} · ${f.change}: ${f.found.map((x) => `${x.rule} (${x.what.slice(0, 70)})`).join("; ")}`);
for (const r of runs) {
  const dir = join(out, r.name);
  if (existsSync(join(dir, "findings.json")))
    spawnSync(process.execPath, [join(base, "tests/motion/report.mjs"), dir, join(out, `${r.name}-report`), "--title", `Motion test: ${r.name}`], {
      stdio: "ignore",
    });
}
console.error(`Watch them: ${join(out, "<run>-report", "index.html")}`);
process.exit(1);
