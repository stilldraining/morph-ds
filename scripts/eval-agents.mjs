// Runs AI agents on ordinary jobs in a real project that uses morph-ds, and scores what they
// write (evals/agents.mjs says which jobs and set-ups). Each run gets its own copy of one
// project: React, TypeScript and Tailwind, with the Button and MotionRoot installed by morph-ds
// from this registry, served locally. The agent is Claude Code, headless and in a clean room:
// none of this machine's settings, MCP servers, skills or memory, no web, and only file tools
// and the type checker. It is told nothing about the system or the test.
//
// Scored from the files on disk, both the first draft and the final file: types (the project's
// own TypeScript), the rule check, the job's checks and habits from other libraries; and from
// the transcript, how it got there: what it read before writing, whether it checked its types,
// and what the run cost. Writes evals/agents/<round>/results.md and keeps each run's files.
//
//   npm run evals:agents -- --round pilot --models haiku --runs 1
//   npm run evals:agents -- --round base --models haiku,sonnet,opus --runs 5 --concurrency 4
//   npm run evals:agents -- --reference     the reference answers in place of agents: proves the harness
//   options: --arms none,guide,agents  --jobs submit,confirm  --keep (leave the projects in the temp folder)
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { homedir, tmpdir } from "node:os";
import { basename, join, relative } from "node:path";
import { pathToFileURL } from "node:url";

import { analyse, safe } from "./lib/answer.mjs";

const base = join(import.meta.dirname, "..");
const { tests } = await import(pathToFileURL(join(base, "evals/tests.mjs")).href);
const { jobs, arms, prompt, agentsNote } = await import(pathToFileURL(join(base, "evals/agents.mjs")).href);

const has = (name) => process.argv.includes(name);
const arg = (name, fallback) => (has(name) ? process.argv[process.argv.indexOf(name) + 1] : fallback);
const list = (name, fallback) => arg(name, fallback).split(",").filter(Boolean);
const reference = has("--reference");
const round = arg("--round", reference ? "reference" : `round-${new Date().toISOString().slice(0, 10)}`);
const models = reference ? ["reference"] : list("--models", "haiku");
const runsEach = Number(arg("--runs", reference ? "1" : "1"));
const armNames = list("--arms", Object.keys(arms).join(","));
const jobKeys = list("--jobs", jobs.map((j) => j.key).join(","));
const concurrency = Number(arg("--concurrency", "4"));
const minutes = Number(arg("--minutes", "10"));
// auto: a classifier approves what's safe and refuses the rest, as many people run agents; dontAsk: only the list below.
const permissionMode = arg("--permissions", "auto");
for (const a of armNames) if (!arms[a]) throw new Error(`No arm "${a}". Arms: ${Object.keys(arms).join(", ")}`);

const started = performance.now();
const seconds = (from) => `${((performance.now() - from) / 1000).toFixed(0)}s`;
const out = join(base, "evals/agents", round);
const root = join(tmpdir(), "morph-ds-agent-eval");
const template = join(root, "template");
// --rescore scores a round again from its saved transcripts and the projects still in the temp
// folder (a round that ran with --keep, or stopped before cleaning up), without running agents.
const rescoring = has("--rescore");
if (!rescoring) rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
else if (!existsSync(join(root, "runs"))) throw new Error(`No projects to rescore in ${root}: run the round with --keep.`);
mkdirSync(template, { recursive: true });
mkdirSync(out, { recursive: true });

/** One command, its output kept; a failure stops everything, with the output shown. Never blocking, so the registry below can answer it. */
function run(cwd, command, label) {
  const from = performance.now();
  return new Promise((resolve, reject) => {
    const child = spawn(command, { cwd, shell: true, stdio: ["ignore", "pipe", "pipe"], timeout: 600_000 });
    let output = "";
    let stdout = "";
    child.stdout.on("data", (d) => ((output += d), (stdout += d)));
    child.stderr.on("data", (d) => (output += d));
    child.on("close", (status) => {
      if (status !== 0) return reject(new Error(`${label} failed:\n${output.trim().split("\n").slice(-30).join("\n")}`));
      console.log(`  ${label} (${seconds(from)})`);
      resolve(stdout);
    });
  });
}

const server = rescoring ? null : await setUp();
async function setUp() {
  /* ---------- The registry, served locally for the whole round, so the agent can add components too ---------- */
  if (!existsSync(join(base, "public/r/registry.json"))) throw new Error("No built registry in public/r. Run: npm run registry:build");
  const server = createServer((req, res) => {
    const path = join(base, "public", decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (path.startsWith(join(base, "public/r")) && existsSync(path)) res.writeHead(200, { "content-type": "application/json" }).end(readFileSync(path));
    else res.writeHead(404).end();
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const registryUrl = `http://127.0.0.1:${server.address().port}/r/{name}.json`;

  /* ---------- The project: a plain app, set up as the docs say, with the Button installed ---------- */
  console.log(`Setting up the project in ${template}`);
  const ours = JSON.parse(readFileSync(join(base, "package.json"), "utf8"));
  const pick = (deps, names) => Object.fromEntries(names.map((n) => [n, deps[n]]));
  // morph-ds, packed as npm would publish it, so `npx morph-ds` works in the project as it will for users.
  const packed = (await run(root, `npm pack "${join(base, "cli")}" --pack-destination "${root}" --silent`, "packed morph-ds")).trim().split("\n").pop();
  const files = {
    "package.json": {
      name: "acme-app",
      private: true,
      dependencies: pick(ours.dependencies, ["react", "react-dom"]),
      devDependencies: {
        ...pick(ours.devDependencies, ["typescript", "@types/react", "@types/react-dom", "tailwindcss"]),
        "morph-ds": `file:${join(root, packed).replace(/\\/g, "/")}`,
      },
    },
    "tsconfig.json": {
      compilerOptions: {
        target: "ES2022",
        lib: ["dom", "dom.iterable", "esnext"],
        jsx: "preserve",
        module: "esnext",
        moduleResolution: "bundler",
        strict: true,
        skipLibCheck: true,
        noEmit: true,
        paths: { "@/*": ["./*"] },
      },
      include: ["**/*.ts", "**/*.tsx"],
      exclude: ["node_modules"],
    },
    "components.json": {
      $schema: "https://ui.shadcn.com/schema.json",
      style: "new-york",
      rsc: true,
      tsx: true,
      tailwind: { config: "", css: "app/globals.css", baseColor: "neutral", cssVariables: true, prefix: "" },
      aliases: { components: "@/components", utils: "@/lib/cn", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks" },
      registries: { "@morph-ds": registryUrl },
    },
    "app/globals.css": '@import "tailwindcss";\n',
    "app/page.tsx": `export default function Home() {\n  return (\n    <main className="p-6">\n      <h1 className="text-heading-lg text-fg-default">Acme</h1>\n    </main>\n  );\n}\n`,
  };
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(join(template, path, ".."), { recursive: true });
    writeFileSync(join(template, path), typeof content === "string" ? content : JSON.stringify(content, null, 2) + "\n");
  }
  await run(template, "npm install --no-audit --no-fund --loglevel=error", "npm install");
  await run(template, "npx morph-ds add button motion-root", "npx morph-ds add button motion-root");
  // Every package any component needs, already in place: the runs share these node_modules, and
  // installs inside a run are dry runs (see projectFor), so a component an agent adds still works.
  const registryPackages = [...new Set(JSON.parse(readFileSync(join(base, "registry.json"), "utf8")).items.flatMap((i) => i.dependencies ?? []))];
  await run(template, `npm install --no-save --no-audit --no-fund --loglevel=error ${registryPackages.join(" ")}`, "every package the components use");
  writeFileSync(
    join(template, "app/layout.tsx"),
    `import "./globals.css";\n\nimport { MotionRoot } from "@/components/ui/motion-root";\n\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="en">\n      <body className="bg-surface-0 text-fg-default">\n        <MotionRoot>{children}</MotionRoot>\n      </body>\n    </html>\n  );\n}\n`,
  );
  const baseline = spawnSync(process.execPath, [join(template, "node_modules/typescript/bin/tsc"), "-p", "tsconfig.json", "--pretty", "false"], {
    cwd: template,
    encoding: "utf8",
  });
  if (baseline.status !== 0) throw new Error(`The project doesn't type-check before any agent touches it:\n${baseline.stdout}`);
  console.log(`  type-checks clean; installed: ${readdirSync(join(template, "components/ui")).join(", ")}`);
  return server;
}
const tsc = join(template, "node_modules/typescript/bin/tsc");
const guides = readdirSync(join(template, "components/ui")).filter((f) => f.endsWith(".md"));

/** A hash of every file the system installed, to see whether an agent changed them. */
const systemFiles = (dir) =>
  Object.fromEntries(
    ["components/ui", "lib"].flatMap((folder) =>
      existsSync(join(dir, folder))
        ? readdirSync(join(dir, folder)).map((f) => [
            `${folder}/${f}`,
            createHash("sha1")
              .update(readFileSync(join(dir, folder, f)))
              .digest("hex"),
          ])
        : [],
    ),
  );
const installed = systemFiles(template);

/* ---------- The runs ---------- */
const plan = [];
const planned = (model, job, armName, n) => ({ model, job, armName, n, test: tests.find((t) => t.id === job.test), id: `${job.key}-${armName}-${model}-${n}` });
if (rescoring) {
  // The round's saved runs, named <job>-<arm>-<model>-<n>.
  for (const id of readdirSync(out).filter((f) => existsSync(join(out, f, "transcript.jsonl")))) {
    const [key, armName, model, n] = id.split("-");
    const job = jobs.find((j) => j.key === key);
    if (job && arms[armName] && jobKeys.includes(key) && armNames.includes(armName)) plan.push(planned(model, job, armName, Number(n)));
  }
} else
  for (const model of models)
    for (const job of jobs.filter((j) => jobKeys.includes(j.key)))
      for (const armName of armNames) for (let n = 1; n <= runsEach; n++) plan.push(planned(model, job, armName, n));
const reported = [...new Set(plan.map((r) => r.model))];
console.log(
  rescoring
    ? `\nRescoring ${plan.length} runs of ${round}`
    : `\n${plan.length} runs: ${models.join(", ")} × ${jobKeys.length} jobs × ${armNames.length} arms × ${runsEach}, ${concurrency} at a time`,
);

/** A project of its own for one run: the template's files, its node_modules shared, set up for its arm. */
function projectFor(r) {
  const dir = join(root, "runs", r.id);
  cpSync(template, dir, { recursive: true, filter: (src) => !src.includes("node_modules") });
  symlinkSync(join(template, "node_modules"), join(dir, "node_modules"), "junction");
  const arm = arms[r.armName];
  if (!arm.guides) for (const g of guides) rmSync(join(dir, "components/ui", g));
  if (arm.agentsMd) writeFileSync(join(dir, "AGENTS.md"), agentsNote({ ui: "components/ui", extension: "tsx", runner: "npx" }));
  // The shared node_modules stay as they are: an install in this run (morph-ds add runs one) only reports.
  writeFileSync(join(dir, ".npmrc"), "dry-run=true\n");
  return dir;
}

/** Claude Code, headless, in a clean room. The prompt goes in on stdin, so no shell ever reads it. */
function agent(r, dir) {
  const args = [
    "-p",
    "--model",
    r.model,
    "--output-format",
    "stream-json",
    "--verbose",
    "--setting-sources",
    "project",
    "--strict-mcp-config",
    "--disable-slash-commands",
    "--no-session-persistence",
    "--permission-mode",
    permissionMode,
    // What an agent does in a project: look around, read, type-check, add components. Nothing else
    // runs, and nothing is asked: what isn't listed is refused, and the refusal is recorded.
    "--allowedTools",
    "Read",
    "Write",
    "Edit",
    "Glob",
    "Grep",
    ...[
      "cd",
      "ls",
      "pwd",
      "cat",
      "head",
      "tail",
      "grep",
      "rg",
      "find",
      "sed",
      "wc",
      "tree",
      "echo",
      "npx tsc",
      "npx morph-ds",
      "node_modules/.bin/tsc",
      "./node_modules/.bin/tsc",
    ].map((c) => `Bash(${c}:*)`),
    ...["Set-Location", "Get-ChildItem", "Get-Content", "Select-String", "npx tsc", "npx morph-ds"].map((c) => `PowerShell(${c}:*)`),
    "--disallowedTools",
    "WebFetch",
    "WebSearch",
  ];
  return new Promise((resolve) => {
    const child = spawn(["claude", ...args.map((a) => `"${a}"`)].join(" "), { cwd: dir, shell: true, stdio: ["pipe", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d));
    child.stderr.on("data", (d) => (stderr += d));
    const timer = setTimeout(() => spawnSync(`taskkill /pid ${child.pid} /T /F`, { shell: true }), minutes * 60_000);
    child.on("close", (status) => {
      clearTimeout(timer);
      resolve({ stdout, stderr, status });
    });
    child.stdin.end(prompt(r.test));
  });
}

const forward = (p) => p.replace(/\\/g, "/");
/** What the transcript shows: the session, the tools used, what was read before writing, the cost. */
function readTranscript(text, file) {
  const events = text
    .split("\n")
    .filter(Boolean)
    .flatMap((l) => {
      try {
        return [JSON.parse(l)];
      } catch {
        return [];
      }
    });
  const init = events.find((e) => e.type === "system" && e.subtype === "init");
  const result = events.find((e) => e.type === "result");
  const calls = events.filter((e) => e.type === "assistant").flatMap((e) => (e.message?.content ?? []).filter((c) => c.type === "tool_use"));
  const target = (c) => forward(String(c.input?.file_path ?? "")).endsWith(file);
  const firstWrite = calls.findIndex((c) => (c.name === "Write" || c.name === "Edit") && target(c));
  const before = firstWrite < 0 ? calls : calls.slice(0, firstWrite);
  // Read with the Read tool, or printed by a shell command (cat, sed, head, Get-Content…) that names
  // it, or a wildcard that takes it in (cat components/ui/*.tsx).
  const shell = (c) => c.name === "Bash" || c.name === "PowerShell";
  const prints = /\b(cat|sed|head|tail|less|more|awk|type|Get-Content|gc)\b/;
  const read = (name) => {
    const ext = name.split(".").pop();
    const path = new RegExp(`components/ui/(${name.replace(".", "\\.")}\\b|\\*(\\.${ext})?(?![\\w.]))`);
    return before.some((c) => {
      if (c.name === "Read") return path.test(forward(String(c.input?.file_path ?? "")));
      const command = forward(String(c.input?.command ?? ""));
      return shell(c) && prints.test(command) && path.test(command);
    });
  };
  const draft = calls.find((c) => c.name === "Write" && target(c))?.input?.content ?? null;
  const commands = calls.filter(shell).map((c) => String(c.input?.command ?? ""));
  return {
    model: init?.model,
    loaded: { mcp: init?.mcp_servers?.length ?? null, skills: init?.skills?.length ?? null, memory: init?.memory_paths ?? null },
    tools: calls.reduce((n, c) => ({ ...n, [c.name]: (n[c.name] ?? 0) + 1 }), {}),
    toolCalls: calls.length,
    readGuide: read("button.md"),
    readComponent: read("button.tsx"),
    typechecked: commands.some((c) => /\btsc\b/.test(c)),
    addedComponents: commands.filter((c) => /morph-ds\s+add/.test(c)),
    denied: (result?.permission_denials ?? []).map((d) => d.tool_name),
    draft,
    outcome: result?.subtype ?? "no result",
    error: result?.is_error ? String(result?.result).slice(0, 200) : null,
    cost: result?.total_cost_usd ?? null,
    turns: result?.num_turns ?? null,
    ms: result?.duration_ms ?? null,
    tokens: result?.usage
      ? (result.usage.input_tokens ?? 0) +
        (result.usage.cache_creation_input_tokens ?? 0) +
        (result.usage.cache_read_input_tokens ?? 0) +
        (result.usage.output_tokens ?? 0)
      : null,
  };
}

/** Type errors by file (relative, forward slashes), from the project's own TypeScript. */
function typeErrors(dir) {
  const result = spawnSync(process.execPath, [tsc, "-p", "tsconfig.json", "--pretty", "false"], { cwd: dir, encoding: "utf8" });
  const byFile = {};
  for (const m of result.stdout.matchAll(/^(.+?)\((\d+),\d+\): error (TS\d+: .*)$/gm))
    (byFile[forward(m[1])] ??= []).push(`line ${m[2]}: ${m[3].slice(0, 160)}`);
  return byFile;
}

const results = [];
async function one(r) {
  const from = performance.now();
  const keep = join(out, r.id);
  const dir = rescoring ? join(root, "runs", r.id) : projectFor(r);
  if (!existsSync(dir)) throw new Error(`No project for ${r.id} in ${join(root, "runs")}.`);
  mkdirSync(keep, { recursive: true });
  let t;
  if (rescoring) t = readTranscript(readFileSync(join(keep, "transcript.jsonl"), "utf8"), r.test.file);
  else if (r.model === "reference") {
    // The known-good answer, placed where an agent would write it: every check should pass.
    const answer = readFileSync(join(base, "evals/reference", `${r.test.reference}.tsx`), "utf8");
    mkdirSync(join(dir, r.test.file, ".."), { recursive: true });
    writeFileSync(join(dir, r.test.file), answer);
    // Components it uses that the project doesn't have yet, added as an agent would add them.
    const missing = [...answer.matchAll(/from "@\/components\/ui\/([\w-]+)"/g)]
      .map((m) => m[1])
      .filter((name) => !existsSync(join(dir, "components/ui", `${name}.tsx`)));
    if (missing.length) await run(dir, `npx morph-ds add ${missing.join(" ")}`, `${r.id}: npx morph-ds add ${missing.join(" ")}`);
    t = {
      model: "reference",
      loaded: {},
      tools: {},
      toolCalls: 0,
      readGuide: null,
      readComponent: null,
      typechecked: null,
      addedComponents: [],
      denied: [],
      draft: answer,
      outcome: "reference",
      error: null,
      cost: 0,
      turns: 0,
      ms: 0,
      tokens: 0,
    };
  } else {
    const { stdout, stderr, status } = await agent(r, dir);
    writeFileSync(join(keep, "transcript.jsonl"), stdout);
    if (stderr.trim()) writeFileSync(join(keep, "stderr.txt"), stderr);
    t = readTranscript(stdout, r.test.file);
    if (status !== 0 && !t.error) t.error = `claude exited ${status}: ${stderr.trim().slice(0, 200)}`;
  }
  const finalPath = join(dir, r.test.file);
  const final = existsSync(finalPath) ? readFileSync(finalPath, "utf8") : null;
  if (final !== null) writeFileSync(join(keep, "final.tsx"), final);
  // The first draft goes beside the final one, so both are type-checked in the project as written.
  const draftRel = `eval-draft/${basename(r.test.file)}`;
  if (t.draft !== null) {
    writeFileSync(join(keep, "draft.tsx"), t.draft);
    mkdirSync(join(dir, "eval-draft"), { recursive: true });
    writeFileSync(join(dir, draftRel), t.draft);
  }
  const errors = typeErrors(dir);
  const now = systemFiles(dir);
  // Installed files it edited or deleted (not the guides its set-up removed); components it added are new files, not changes.
  const changedSystem = Object.keys(installed).filter((f) => installed[f] !== now[f] && !(f.endsWith(".md") && !arms[r.armName].guides && !now[f]));
  const otherFiles = Object.keys(errors).filter((f) => f !== forward(r.test.file) && f !== draftRel && !f.startsWith("components/ui") && !f.startsWith("lib/"));
  results.push({
    ...r,
    t,
    dir,
    keep,
    final: final === null ? null : { code: final, types: errors[forward(r.test.file)] ?? [], path: join(keep, "final.tsx") },
    draft: t.draft === null ? null : { code: t.draft, types: errors[draftRel] ?? [], path: join(keep, "draft.tsx") },
    otherTypeErrors: otherFiles.flatMap((f) => errors[f].map((e) => `${f} ${e}`)),
    changedSystem,
  });
  console.log(
    `  ${r.id.padEnd(28)} ${t.error ? `error: ${t.error}` : `${final === null ? "no file" : "written"}, ${t.toolCalls} tool calls`} (${seconds(from)})`,
  );
}

const queue = [...plan];
await Promise.all(
  Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length) await one(queue.shift());
  }),
);
server?.close();

/* ---------- Scoring ---------- */
const answers = results.flatMap((r) => [r.final, r.draft].filter(Boolean));
// The rule check, a batch of files at a time: Windows caps a command line at 32,767 characters.
const rules = [];
for (let i = 0; i < answers.length; i += 40) {
  const batch = answers.slice(i, i + 40).map((a) => a.path);
  const checked = spawnSync(process.execPath, [join(base, "scripts/check-rules.mjs"), "--files", ...batch], {
    cwd: base,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (checked.error || !checked.stdout) throw new Error(`The rule check failed: ${checked.error?.message ?? checked.stderr}`);
  rules.push(...JSON.parse(checked.stdout));
}
const score = (answer, test) => {
  if (!answer) return null;
  const a = analyse(answer.code);
  return {
    types: answer.types,
    rules: (rules.find((r) => r.file === answer.path)?.problems ?? []).map((p) => p.replace(/^[^ ]+:(\d+)\s+/, "line $1: ")),
    checks: test.checks.map(([label, fn]) => ({ label, pass: safe(fn, a) })),
    recall: test.recall.filter(([, fn]) => safe(fn, a)).map(([label]) => label),
  };
};
for (const r of results) {
  r.scoreFinal = score(r.final, r.test);
  r.scoreDraft = score(r.draft, r.test);
  writeFileSync(
    join(r.keep, "score.json"),
    JSON.stringify(
      {
        id: r.id,
        model: r.t.model,
        arm: r.armName,
        job: r.job.key,
        process: { ...r.t, draft: undefined },
        final: r.scoreFinal,
        draft: r.scoreDraft,
        otherTypeErrors: r.otherTypeErrors,
        changedSystem: r.changedSystem,
      },
      null,
      2,
    ),
  );
}

/* ---------- The report ---------- */
const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : NaN);
const pct = (n, d) => (d ? `${Math.round((100 * n) / d)}%` : "–");
const passes = (s) => s.checks.filter((c) => c.pass).length;
const clean = (s) => s && s.types.length === 0 && s.rules.length === 0 && s.checks.every((c) => c.pass) && s.recall.length === 0;
function row(label, rs) {
  const done = rs.filter((r) => r.scoreFinal);
  const drafts = rs.filter((r) => r.scoreDraft);
  const checksEach = rs[0]?.test.checks.length ?? 0;
  return [
    label,
    rs.length,
    pct(done.length, rs.length),
    pct(drafts.filter((r) => clean(r.scoreDraft)).length, rs.length),
    pct(done.filter((r) => clean(r.scoreFinal)).length, rs.length),
    pct(done.filter((r) => r.scoreFinal.types.length === 0).length, done.length),
    mean(done.map((r) => r.scoreFinal.rules.length)).toFixed(1),
    `${mean(done.map((r) => passes(r.scoreFinal))).toFixed(1)}/${checksEach}`,
    mean(done.map((r) => r.scoreFinal.recall.length)).toFixed(1),
    r0(rs, (r) => r.t.readGuide),
    r0(rs, (r) => r.t.readComponent),
    r0(rs, (r) => r.t.typechecked),
    rs.some((r) => r.t.cost) ? `$${mean(rs.map((r) => r.t.cost ?? 0)).toFixed(2)}` : "–",
    rs.some((r) => r.t.ms) ? `${Math.round(mean(rs.map((r) => r.t.ms ?? 0)) / 1000)}s` : "–",
  ].join(" | ");
}
function r0(rs, f) {
  const known = rs.filter((r) => f(r) !== null && f(r) !== undefined);
  return known.length ? pct(known.filter(f).length, known.length) : "–";
}
const header = [
  "| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read button.tsx first | Ran tsc | Cost | Time |",
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
];
const lines = [
  `# Agent tests: ${round}`,
  "",
  `Run ${new Date().toISOString().slice(0, 16).replace("T", " ")} by \`npm run evals:agents\` (\`scripts/eval-agents.mjs\`; set-ups and jobs in \`evals/agents.mjs\`). Each run's transcript, files and score are in this folder.`,
  "",
  "**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file. Cost is what the API would charge, as Claude Code reports it.",
  "",
];
for (const model of reported) {
  const mine = results.filter((r) => r.model === model);
  lines.push(`## ${model}${mine[0]?.t.model ? ` (${mine[0].t.model})` : ""}`, "", ...header);
  for (const armName of armNames)
    lines.push(
      `| ${row(
        `${armName}: ${arms[armName].title}`,
        mine.filter((r) => r.armName === armName),
      )} |`,
    );
  lines.push("", "| Job × set-up | " + header[0].split(" | ").slice(1).join(" | "), header[1]);
  for (const job of jobs.filter((j) => jobKeys.includes(j.key)))
    for (const armName of armNames)
      lines.push(
        `| ${row(
          `${job.key} × ${armName}`,
          mine.filter((r) => r.job.key === job.key && r.armName === armName),
        )} |`,
      );
  lines.push("");
}
lines.push("## Every run", "");
for (const r of results) {
  const s = r.scoreFinal;
  const problems = [
    ...(r.t.error ? [`Error: ${r.t.error}`] : []),
    ...(s
      ? [
          ...s.types.map((x) => `Type: ${x}`),
          ...s.rules.map((x) => `Rule: ${x}`),
          ...s.checks.filter((c) => !c.pass).map((c) => `Task: ${c.label}`),
          ...s.recall.map((x) => `Habit: ${x}`),
        ]
      : ["No file written"]),
    ...r.otherTypeErrors.map((x) => `Type error elsewhere: ${x}`),
    ...r.changedSystem.map((f) => `Changed the system's file ${f}`),
    ...(r.t.denied.length ? [`Denied: ${[...new Set(r.t.denied)].join(", ")}`] : []),
  ];
  const how = `${r.t.toolCalls} tool calls (${
    Object.entries(r.t.tools)
      .map(([k, v]) => `${k} ${v}`)
      .join(", ") || "none"
  })`;
  lines.push(`- **${r.id}**: ${problems.length ? "" : "right. "}${how}.${problems.length ? `\n  - ${problems.join("\n  - ")}` : ""}`);
}
writeFileSync(join(out, "results.md"), lines.join("\n") + "\n");

console.log(`\n${results.length} runs in ${seconds(started)}; report in ${relative(base, join(out, "results.md"))}`);
for (const model of reported)
  for (const armName of armNames)
    console.log(
      `  ${row(
        `${model} ${armName}`,
        results.filter((r) => r.model === model && r.armName === armName),
      )}`,
    );
if (!has("--keep")) rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
else console.log(`The projects are kept in ${root}`);
// Claude Code makes a folder in ~/.claude/projects for each place it runs (an empty memory
// folder, as sessions aren't kept). These are the runs' own, named after their folders here.
const claudeProjects = join(homedir(), ".claude/projects");
const runFolders = join(root, "runs").replace(/[^a-zA-Z0-9]/g, "-") + "-";
if (existsSync(claudeProjects))
  for (const folder of readdirSync(claudeProjects).filter((f) => f.startsWith(runFolders)))
    rmSync(join(claudeProjects, folder), { recursive: true, force: true });
