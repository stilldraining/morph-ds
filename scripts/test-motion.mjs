// The motion audit as a test: every change the named components can make, played frame by frame on
// a frozen clock and judged against the motion rules (tests/motion). It serves the built site
// itself, like behaviour:test, so run `npx next build` first.
//
//   npm run motion:test                      every component, built fresh (about 40 minutes on the owner's machine)
//   npm run motion:test -- sidebar sheet     just these, with where they meet others and on phones
//
// For each named component: its stage on /stages; the compositions on /stages/compose that use it;
// and its phone steps on a 390px touch screen. It fails if any change breaks a rule, and writes a
// review page of the failures (tests/motion/report.mjs) for a person to watch.
//
// The full run is the gate into main. It is too heavy for GitHub's small machines (it ran past two
// hours there, 2026-12-05), so it runs here, and when the commit it tested is the one on GitHub it
// marks that commit with the "motion-audit" status. main requires that status, so a commit nobody
// has run the full audit on can't be merged; any new commit needs a new run.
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
const started = Date.now();

// The full run marks the commit it tested on GitHub, but only when that commit is exactly what was
// tested: nothing uncommitted, and the same commit at the head of a branch on GitHub. That can be a
// separate copy (git worktree add --detach), so the main folder is free while it runs.
const git = (...args) => spawnSync("git", args, { cwd: base, encoding: "utf8" }).stdout?.trim() ?? "";
const commit = () => {
  const sha = git("rev-parse", "HEAD");
  const heads = git("ls-remote", "--heads", "origin")
    .split("\n")
    .map((l) => l.split(/\s/)[0]);
  if (git("status", "--porcelain")) return { sha, why: "there are uncommitted changes" };
  if (!heads.includes(sha)) return { sha, why: "this commit isn't the head of a branch on GitHub (push it first)" };
  return { sha };
};
const mark = (sha, state, description) => {
  const r = spawnSync(
    "gh",
    [
      "api",
      "--method",
      "POST",
      `repos/{owner}/{repo}/statuses/${sha}`,
      "-f",
      `state=${state}`,
      "-f",
      "context=motion-audit",
      "-f",
      `description=${description}`,
    ],
    { cwd: base, encoding: "utf8" },
  );
  if (r.status !== 0) console.error(`Couldn't mark ${sha.slice(0, 7)} on GitHub: ${(r.stderr || r.error?.message || "").trim()}`);
  return r.status === 0;
};
const tested = named.length ? null : commit();
if (tested) {
  if (tested.why) console.log(`Full run, but it won't mark the commit on GitHub: ${tested.why}.`);
  else mark(tested.sha, "pending", "The full motion audit is running");
  // Built fresh, so the run tests this commit and not an older build. Next may stop a build once
  // to show an upgrade notice; the second run builds.
  const build = () => spawnSync(process.execPath, [join(base, "node_modules/next/dist/bin/next"), "build"], { cwd: base, stdio: "inherit" }).status === 0;
  if (!build() && !build()) {
    if (!tested.why) mark(tested.sha, "error", "The build failed");
    throw new Error("next build failed");
  }
}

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
const minutes = Math.round((Date.now() - started) / 60000);
// Mark the commit only if it's still the one tested: nothing changed or committed during the run.
const after = tested && !tested.why ? commit() : null;
const markable = after && !after.why && after.sha === tested.sha;
if (after && !markable) console.error(`Not marking ${tested.sha.slice(0, 7)} on GitHub: it changed during the run.`);
if (!findings.length) {
  console.log(`\nMotion test: every change of ${want.length} components passed (${minutes} min).`);
  if (markable && mark(tested.sha, "success", `Every change of ${want.length} components passed`))
    console.log(`Marked ${tested.sha.slice(0, 7)} on GitHub: motion-audit passed.`);
  process.exit(0);
}
if (markable) mark(tested.sha, "failure", `${findings.length} changes broke a motion rule`);
console.error(`\nMotion test: ${findings.length} changes broke a rule (${minutes} min).`);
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
