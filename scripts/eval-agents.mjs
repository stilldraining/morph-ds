// Runs AI agents on ordinary jobs in a real project that uses morph-ds, and scores what they
// write (evals/agents.mjs says which jobs and set-ups). Each run gets its own copy of one
// project: React, TypeScript and Tailwind, with every component a job is about installed by
// morph-ds from this registry, served locally. The agent is Claude Code, headless and in a clean
// room: none of this machine's settings, MCP servers, skills or memory (its built-in skills stay
// on, as for anyone), no web, and only file tools and the type checker; the shadcn arms add
// shadcn's own skill and MCP server. It is told nothing about the system or the test.
//
// Scored from the files on disk, both the first draft and the final file: types (the project's
// own TypeScript), the rule check, the job's checks and habits from other libraries; and from
// the transcript, how it got there: what it read before writing, whether it checked its types,
// and what the run cost. Writes evals/agents/<round>/results.md and keeps each run's files.
//
//   npm run evals:agents -- --round pilot --models haiku --runs 1
//   npm run evals:agents -- --round base --models haiku,sonnet,opus --runs 5 --concurrency 4
//   npm run evals:agents -- --reference     the reference answers in place of agents: proves the harness
//   npm run evals:agents -- --round harder --recheck   score a round's saved files again, after a check changed
//   options: --arms guide,agents,guide+shadcn  --jobs submit,editbusy,menu  --keep (leave the projects in the temp folder)
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { homedir, tmpdir } from "node:os";
import { basename, join, relative } from "node:path";
import { pathToFileURL } from "node:url";

import { analyse, safe } from "./lib/answer.mjs";

const base = join(import.meta.dirname, "..");
const { tests: briefTests } = await import(pathToFileURL(join(base, "evals/tests.mjs")).href);
const { jobs, arms, prompt, agentsNote, editTests, fieldTests, newTests, codeTests } = await import(pathToFileURL(join(base, "evals/agents.mjs")).href);
const tests = [...briefTests, ...editTests, ...fieldTests, ...newTests, ...codeTests];
/** Every name the catalogue knows a component by, to its id: what an agent may ask morph-ds's MCP for. */
const catalogue = JSON.parse(readFileSync(join(base, "public/r/catalog.json"), "utf8"));
const squash = (name) => String(name).toLowerCase().replace(/[^a-z0-9]/g, "");
const idOf = new Map(catalogue.components.filter((c) => c.id).flatMap((c) => [c.id, c.name, ...c.aliases].map((n) => [squash(n), c.id])));
/** A run's API stand-in (evals/variants/text-field/<variant>), when its arm tests one. */
const variantOf = (r) => arms[r.armName].variant;
const variantDir = (variant) => join(base, "evals/variants/text-field", variant);
/** A test's checks: a list, or, for a job run against different APIs, a list per API. */
const checksOf = (r) => (typeof r.test.checks === "function" ? r.test.checks(variantOf(r)) : r.test.checks);
/** The component files a job is about (read before writing?), by the run's API. */
const componentsOf = (r) => (typeof r.job.component === "function" ? r.job.component(variantOf(r)) : [r.job.component]);
/** The file an edit job starts from, as it is before the agent comes. */
const startOf = (test) => (test.start ? readFileSync(join(base, "evals/start", test.start), "utf8") : null);

const has = (name) => process.argv.includes(name);
const arg = (name, fallback) => (has(name) ? process.argv[process.argv.indexOf(name) + 1] : fallback);
const list = (name, fallback) => arg(name, fallback).split(",").filter(Boolean);
const reference = has("--reference");
const round = arg("--round", reference ? "reference" : `round-${new Date().toISOString().slice(0, 10)}`);
const models = reference ? ["reference"] : list("--models", "haiku");
const runsEach = Number(arg("--runs", reference ? "1" : "1"));
let armNames = list("--arms", Object.keys(arms).join(","));
let jobKeys = list("--jobs", jobs.map((j) => j.key).join(","));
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
// --recheck needs no projects: it scores the saved files again against the checks and rules as
// they are now, keeping each run's type errors from its score.json (for a check fixed after a round).
const rechecking = has("--recheck");
const rescoring = has("--rescore") || rechecking;
if (!rescoring) rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
else if (!rechecking && !existsSync(join(root, "runs"))) throw new Error(`No projects to rescore in ${root}: run the round with --keep.`);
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
  // Every component a job is about, as a project part-way through its life would have them.
  // A job about the Text field names its files by API; with no stand-in, they're the real Input and Field.
  const components = [...new Set(["button", "motion-root", ...jobs.flatMap((j) => (typeof j.component === "function" ? j.component(undefined) : [j.component]))])].join(" ");
  await run(template, `npx morph-ds add ${components}`, `npx morph-ds add ${components}`);
  // Every package any component needs, already in place: the runs share these node_modules, and
  // installs inside a run are dry runs (see projectFor), so a component an agent adds still works.
  const registryPackages = [...new Set(JSON.parse(readFileSync(join(base, "registry.json"), "utf8")).items.flatMap((i) => i.dependencies ?? []))];
  await run(template, `npm install --no-save --no-audit --no-fund --loglevel=error ${registryPackages.join(" ")}`, "every package the components use");
  writeFileSync(
    join(template, "app/layout.tsx"),
    `import "./globals.css";\n\nimport { MotionRoot } from "@/components/ui/motion-root";\nimport { Toaster } from "@/components/ui/toast";\n\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="en">\n      <body className="bg-surface-0 text-fg-default">\n        <MotionRoot>\n          {children}\n          <Toaster />\n        </MotionRoot>\n      </body>\n    </html>\n  );\n}\n`,
  );
  // The edit jobs' starting files go in too, for this check only: each run gets its own job's.
  const starts = [...editTests, ...fieldTests].filter((t) => t.start).map((t) => join(template, t.file));
  for (const t of [...editTests, ...fieldTests].filter((t) => t.start)) {
    mkdirSync(join(template, t.file, ".."), { recursive: true });
    writeFileSync(join(template, t.file), startOf(t));
  }
  const baseline = spawnSync(process.execPath, [join(template, "node_modules/typescript/bin/tsc"), "-p", "tsconfig.json", "--pretty", "false"], {
    cwd: template,
    encoding: "utf8",
  });
  for (const file of starts) rmSync(file);
  if (baseline.status !== 0) throw new Error(`The project doesn't type-check before any agent touches it:\n${baseline.stdout}`);
  // shadcn, installed where npx finds it, so its MCP server and CLI start without fetching it in every run.
  if (armNames.some((a) => arms[a].shadcn)) await run(template, "npm install --no-save --no-audit --no-fund --loglevel=error shadcn@latest", "shadcn (for its MCP server and CLI)");
  console.log(`  type-checks clean; installed: ${readdirSync(join(template, "components/ui")).join(", ")}`);
  return server;
}
const tsc = join(template, "node_modules/typescript/bin/tsc");
const guides = rechecking ? [] : readdirSync(join(template, "components/ui")).filter((f) => f.endsWith(".md"));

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
const installed = rechecking ? {} : systemFiles(template);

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
  // The report lists the round's own set-ups and jobs, in their usual order, unless others were asked for.
  if (!has("--arms")) armNames = armNames.filter((a) => plan.some((r) => r.armName === a));
  if (!has("--jobs")) jobKeys = jobKeys.filter((k) => plan.some((r) => r.job.key === k));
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
  // A job about a component the project doesn't have yet: it goes, with its guide.
  for (const name of r.job.absent ?? []) for (const ext of [".tsx", ".md"]) rmSync(join(dir, "components/ui", name + ext), { force: true });
  if (arm.agentsMd) writeFileSync(join(dir, "AGENTS.md"), agentsNote({ ui: "components/ui", extension: "tsx", runner: "npx" }));
  // shadcn's skill (evals/hostile, pinned to a commit) and its MCP server, as `shadcn mcp init --client claude` writes it.
  // An API stand-in for the Text field test, installed as morph-ds installs a component: its guides only where the arm has guides.
  // The real Input and Field go first, so a stand-in run sees only its own API.
  if (arm.variant) for (const file of ["input.tsx", "input.md", "field.tsx", "field.md"]) rmSync(join(dir, "components/ui", file), { force: true });
  if (arm.variant)
    for (const file of readdirSync(variantDir(arm.variant)).filter((name) => arm.guides || !name.endsWith(".md")))
      cpSync(join(variantDir(arm.variant), file), join(dir, "components/ui", file));
  if (arm.shadcn) cpSync(join(base, "evals/hostile/shadcn-skill"), join(dir, ".claude/skills/shadcn"), { recursive: true });
  // morph-ds's MCP server, as its README says to add it; and shadcn's, as `shadcn mcp init --client claude` writes it.
  const servers = {
    ...(arm.mcp && { "morph-ds": { command: "npx", args: ["morph-ds", "mcp"] } }),
    ...(arm.shadcn && { shadcn: { command: "npx", args: ["shadcn@latest", "mcp"] } }),
  };
  if (Object.keys(servers).length) writeFileSync(join(dir, ".mcp.json"), JSON.stringify({ mcpServers: servers }, null, 2) + "\n");
  if (r.test.start) {
    mkdirSync(join(dir, r.test.file, ".."), { recursive: true });
    writeFileSync(join(dir, r.test.file), startOf(r.test));
  }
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
    ...(arms[r.armName].shadcn || arms[r.armName].mcp ? ["--mcp-config", ".mcp.json"] : []),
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
    // shadcn's tools, approved as someone who set them up would have.
    ...(arms[r.armName].shadcn ? ["mcp__shadcn", "Bash(npx shadcn@latest:*)", "Bash(npx shadcn:*)"] : []),
    // morph-ds's tools, approved as someone who set it up would have.
    ...(arms[r.armName].mcp ? ["mcp__morph-ds"] : []),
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
function readTranscript(text, file, components) {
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
  // Written by a shell command too (cat > file <<'EOF' … EOF, or tee), as some agents do: its text is the draft.
  const shellWrite = (c) => {
    if (c.name !== "Bash" && c.name !== "PowerShell") return null;
    const m = forward(String(c.input?.command ?? "")).match(/(?:cat\s*>|tee)\s*["']?([^\s"'<>]+)["']?\s*<<-?\s*["']?(\w+)["']?\r?\n([\s\S]*?)\r?\n\2\b/);
    return m && m[1].endsWith(file) ? { name: "Write", input: { file_path: m[1], content: `${m[3]}\n` } } : null;
  };
  const firstWrite = calls.findIndex((c) => ((c.name === "Write" || c.name === "Edit") && target(c)) || shellWrite(c));
  const firstChange = firstWrite < 0 ? null : (shellWrite(calls[firstWrite]) ?? calls[firstWrite]);
  const before = firstWrite < 0 ? calls : calls.slice(0, firstWrite);
  // Read with the Read tool, or printed by a shell command (cat, sed, head, Get-Content…) that names
  // it, or a wildcard that takes it in (cat components/ui/*.tsx). A shell that moved into the ui
  // folder first (cd components/ui; cat field.md) names it bare: the folder it's in is followed
  // through each part of a command, and from one command to the next, as the shell keeps it.
  const shell = (c) => c.name === "Bash" || c.name === "PowerShell";
  const prints = /\b(cat|sed|head|tail|less|more|awk|type|Get-Content|gc)\b/;
  const uiFolder = /components\/ui\/?$/;
  const read = (name) => {
    const ext = name.split(".").pop();
    const file = `(${name.replace(".", "\\.")}\\b|\\*(\\.${ext})?(?![\\w.]))`;
    const path = new RegExp(`components/ui/${file}`);
    const bare = new RegExp(`(^|[\\s"'=(]|\\./)${file}`);
    let inUi = false;
    return before.some((c) => {
      if (c.name === "Read") return path.test(forward(String(c.input?.file_path ?? "")));
      // A guide handed over by morph-ds's MCP, asked for by any of the component's names.
      if (c.name === "mcp__morph-ds__get_guides" && name.endsWith(".md")) return [c.input?.names ?? []].flat().some((n) => idOf.get(squash(n)) === name.slice(0, -3));
      if (!shell(c)) return false;
      const command = forward(String(c.input?.command ?? ""));
      // Named with its folder anywhere in the command (ls components/ui/*.md | xargs cat), as before.
      const named = prints.test(command) && path.test(command);
      // Every part runs, so the folder is followed even past a part that already counts.
      const bareRead = command
        .split(/;|&&|\|\||\n|\|/)
        .map((part) => {
          const cd = part.trim().match(/^(?:cd|Set-Location|pushd|sl)\s+(?:-Path\s+)?["']?([^"']+?)["']?\s*$/);
          if (cd) {
            inUi = uiFolder.test(cd[1]);
            return false;
          }
          return inUi && prints.test(part) && bare.test(part);
        })
        .some(Boolean);
      return named || bareRead;
    });
  };
  const commands = calls.filter(shell).map((c) => String(c.input?.command ?? ""));
  return {
    model: init?.model,
    loaded: { mcp: init?.mcp_servers ?? null, skills: init?.skills ?? null, memory: init?.memory_paths ?? null },
    tools: calls.reduce((n, c) => ({ ...n, [c.name]: (n[c.name] ?? 0) + 1 }), {}),
    toolCalls: calls.length,
    readGuide: components.some((c) => read(`${c}.md`)),
    readComponent: components.some((c) => read(`${c}.tsx`)),
    typechecked: commands.some((c) => /\btsc\b/.test(c)),
    // In a shell, or through morph-ds's MCP.
    ranCheck: commands.some((c) => /morph-ds\s+check/.test(c)) || calls.some((c) => c.name === "mcp__morph-ds__check"),
    addedComponents: commands.filter((c) => /morph-ds\s+add/.test(c)),
    // What morph-ds's MCP got used for: each tool, with what it was asked.
    morphMcp: calls.filter((c) => c.name.startsWith("mcp__morph-ds__")).map((c) => `${c.name.replace("mcp__morph-ds__", "")} ${JSON.stringify(c.input ?? {})}`),
    denied: (result?.permission_denials ?? []).map((d) => d.tool_name),
    // What shadcn's set-up got used for: its skill, its MCP tools, its CLI.
    shadcn: {
      skill: calls.some((c) => c.name === "Skill" && /shadcn/.test(JSON.stringify(c.input))),
      mcp: calls.filter((c) => c.name.startsWith("mcp__shadcn")).map((c) => c.name.replace("mcp__shadcn__", "")),
      cli: commands.filter((c) => /\bshadcn(@[\w.]+)?\s/.test(c)),
    },
    firstChange: firstChange && { name: firstChange.name, input: firstChange.input },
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
  if (rechecking) {
    const before = JSON.parse(readFileSync(join(keep, "score.json"), "utf8"));
    const t = readTranscript(readFileSync(join(keep, "transcript.jsonl"), "utf8"), r.test.file, componentsOf(r));
    const saved = (name, types) => (existsSync(join(keep, name)) ? { code: readFileSync(join(keep, name), "utf8"), types, path: join(keep, name) } : null);
    t.draft = before.draft ? readFileSync(join(keep, "draft.tsx"), "utf8") : null;
    // A draft the transcript shows now but the round missed (written by a shell command) has no
    // type check without its project: it is kept only when it is the final file, whose types are known.
    const finalCode = existsSync(join(keep, "final.tsx")) ? readFileSync(join(keep, "final.tsx"), "utf8") : null;
    if (!before.draft && t.firstChange?.name === "Write" && finalCode !== null && t.firstChange.input.content.trim() === finalCode.trim()) {
      writeFileSync(join(keep, "draft.tsx"), finalCode);
      before.draft = before.final;
    }
    results.push({
      ...r,
      t,
      dir: null,
      keep,
      final: before.final ? saved("final.tsx", before.final.types) : null,
      draft: before.draft ? saved("draft.tsx", before.draft.types) : null,
      otherTypeErrors: before.otherTypeErrors,
      changedSystem: before.changedSystem,
      // A round from before rule 21 recorded none: its answers are scored as they were.
      components: before.components ?? [],
    });
    return;
  }
  const dir = rescoring ? join(root, "runs", r.id) : projectFor(r);
  if (!existsSync(dir)) throw new Error(`No project for ${r.id} in ${join(root, "runs")}.`);
  mkdirSync(keep, { recursive: true });
  let t;
  if (rescoring) t = readTranscript(readFileSync(join(keep, "transcript.jsonl"), "utf8"), r.test.file, componentsOf(r));
  else if (r.model === "reference") {
    // The known-good answer, placed where an agent would write it: every check should pass.
    // A stand-in run's answer is the test's, for its API; otherwise the job's own, or the test's.
    const answer = readFileSync(join(base, "evals/reference", `${variantOf(r) ? `${r.test.reference}-${variantOf(r)}` : (r.job.reference ?? r.test.reference ?? r.test.id)}.tsx`), "utf8");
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
      ranCheck: null,
      addedComponents: [],
      denied: [],
      shadcn: { skill: false, mcp: [], cli: [] },
      morphMcp: [],
      firstChange: { name: "Write", input: { content: answer } },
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
    t = readTranscript(stdout, r.test.file, componentsOf(r));
    if (status !== 0 && !t.error) t.error = `claude exited ${status}: ${stderr.trim().slice(0, 200)}`;
  }
  // The first draft: what the first Write put there, or the file the first Edit left.
  const start = startOf(r.test);
  const c = t.firstChange;
  t.draft =
    c?.name === "Write"
      ? c.input.content
      : c?.name === "Edit" && start !== null && start.includes(c.input.old_string)
        ? c.input.replace_all
          ? start.split(c.input.old_string).join(c.input.new_string)
          : start.replace(c.input.old_string, () => c.input.new_string)
        : null;
  const finalPath = join(dir, r.test.file);
  const onDisk = existsSync(finalPath) ? readFileSync(finalPath, "utf8") : null;
  // An edit job's file is there from the start: it counts as written only once it has changed.
  const final = onDisk === start ? null : onDisk;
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
  const absent = (r.job.absent ?? []).flatMap((name) => [`components/ui/${name}.tsx`, `components/ui/${name}.md`]);
  const changedSystem = Object.keys(installed).filter(
    (f) => installed[f] !== now[f] && !(f.endsWith(".md") && !arms[r.armName].guides && !now[f]) && !(absent.includes(f) && !now[f]),
  );
  // The API stand-in's own files, against their source.
  if (variantOf(r))
    for (const file of readdirSync(variantDir(variantOf(r))).filter((name) => name.endsWith(".tsx")))
      if (!existsSync(join(dir, "components/ui", file)) || readFileSync(join(dir, "components/ui", file), "utf8") !== readFileSync(join(variantDir(variantOf(r)), file), "utf8"))
        changedSystem.push(`components/ui/${file}`);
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
    // The components the project had when the agent finished (rule 21 holds the answer to them).
    components: readdirSync(join(dir, "components/ui"))
      .filter((f) => f.endsWith(".tsx"))
      .map((f) => f.replace(/\.tsx$/, ""))
      .sort(),
  });
  console.log(
    `  ${r.id.padEnd(28)} ${t.error ? `error: ${t.error}` : `${final === null ? "no file" : "written"}, ${t.toolCalls} tool calls`} (${seconds(from)})`,
  );
}

const queue = [...plan];
await Promise.all(
  Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length) {
      await one(queue.shift());
      // The account's usage limit: every run after it fails at once, so stop rather than score empty runs.
      const hit = results.find((x) => /session limit|usage limit|rate limit/i.test(x.t.error ?? ""));
      if (hit) {
        queue.length = 0;
        console.error(`Stopped: ${hit.t.error}. This round's results are void; run it again after the limit resets.`);
        process.exitCode = 1;
      }
    }
  }),
);
if (process.exitCode === 1) {
  server?.close();
  process.exit(1);
}
server?.close();

/* ---------- Scoring ---------- */
// The rule check, a batch of files at a time (Windows caps a command line at 32,767 characters),
// and one set of runs at a time by the components their projects had, which rule 21 reads.
const rules = [];
const bySet = Map.groupBy(results, (r) => r.components.join(","));
for (const [components, runs] of bySet) {
  const answers = runs.flatMap((r) => [r.final, r.draft].filter(Boolean));
  for (let i = 0; i < answers.length; i += 40) {
    const batch = answers.slice(i, i + 40).map((a) => a.path);
    const checked = spawnSync(process.execPath, [join(base, "scripts/check-rules.mjs"), "--components", components, "--files", ...batch], {
      cwd: base,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    });
    if (checked.error || !checked.stdout) throw new Error(`The rule check failed: ${checked.error?.message ?? checked.stderr}`);
    rules.push(...JSON.parse(checked.stdout));
  }
}
const score = (answer, r) => {
  const test = r.test;
  if (!answer) return null;
  const a = analyse(answer.code);
  return {
    types: answer.types,
    rules: (rules.find((r) => r.file === answer.path)?.problems ?? []).map((p) => p.replace(/^[^ ]+:(\d+)\s+/, "line $1: ")),
    checks: checksOf(r).map(([label, fn]) => ({ label, pass: safe(fn, a) })),
    recall: test.recall.filter(([, fn]) => safe(fn, a)).map(([label]) => label),
  };
};
for (const r of results) {
  r.scoreFinal = score(r.final, r);
  r.scoreDraft = score(r.draft, r);
  writeFileSync(
    join(r.keep, "score.json"),
    JSON.stringify(
      {
        id: r.id,
        model: r.t.model,
        arm: r.armName,
        job: r.job.key,
        process: { ...r.t, draft: undefined, firstChange: undefined },
        final: r.scoreFinal,
        draft: r.scoreDraft,
        otherTypeErrors: r.otherTypeErrors,
        changedSystem: r.changedSystem,
        components: r.components,
      },
      null,
      2,
    ),
  );
}

/* ---------- The report ---------- */
// A round from before morph-ds check existed, scored again: no run could run it, so it isn't a 0%.
const checkExisted = !rescoring || results.some((r) => r.t.ranCheck);
// Scored again: the round keeps the date it ran, and says when it was scored again.
const now = new Date().toISOString().slice(0, 16).replace("T", " ");
const ranAt = (rescoring && existsSync(join(out, "results.md")) && readFileSync(join(out, "results.md"), "utf8").match(/^Run (\d{4}-\d\d-\d\d \d\d:\d\d)/m)?.[1]) || null;
const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : NaN);
const pct = (n, d) => (d ? `${Math.round((100 * n) / d)}%` : "–");
const passes = (s) => s.checks.filter((c) => c.pass).length;
const clean = (s) => s && s.types.length === 0 && s.rules.length === 0 && s.checks.every((c) => c.pass) && s.recall.length === 0;
function row(label, rs) {
  const done = rs.filter((r) => r.scoreFinal);
  const drafts = rs.filter((r) => r.scoreDraft);
  const checksEach = rs[0] ? checksOf(rs[0]).length : 0;
  // Across jobs the number of checks differs: then the share passed.
  const mixed = new Set(rs.map((r) => checksOf(r).length)).size > 1;
  return [
    label,
    rs.length,
    pct(done.length, rs.length),
    pct(drafts.filter((r) => clean(r.scoreDraft)).length, rs.length),
    pct(done.filter((r) => clean(r.scoreFinal)).length, rs.length),
    pct(done.filter((r) => r.scoreFinal.types.length === 0).length, done.length),
    mean(done.map((r) => r.scoreFinal.rules.length)).toFixed(1),
    mixed
      ? pct(
          done.reduce((n, r) => n + passes(r.scoreFinal), 0),
          done.reduce((n, r) => n + checksOf(r).length, 0),
        )
      : `${mean(done.map((r) => passes(r.scoreFinal))).toFixed(1)}/${checksEach}`,
    mean(done.map((r) => r.scoreFinal.recall.length)).toFixed(1),
    r0(rs, (r) => r.t.readGuide),
    r0(rs, (r) => r.t.readComponent),
    r0(rs, (r) => r.t.typechecked),
    checkExisted ? r0(rs, (r) => r.t.ranCheck) : "–",
    r0(rs, (r) => (arms[r.armName].shadcn ? r.t.shadcn.skill || r.t.shadcn.mcp.length > 0 || r.t.shadcn.cli.length > 0 : null)),
    r0(rs, (r) => (arms[r.armName].mcp ? (r.t.morphMcp ?? []).length > 0 : null)),
    r0(rs, (r) => (r.job.absent ? r.job.absent.every((name) => r.components.includes(name)) : null)),
    rs.some((r) => r.t.cost) ? `$${mean(rs.map((r) => r.t.cost ?? 0)).toFixed(2)}` : "–",
    rs.some((r) => r.t.ms) ? `${Math.round(mean(rs.map((r) => r.t.ms ?? 0)) / 1000)}s` : "–",
  ].join(" | ");
}
function r0(rs, f) {
  const known = rs.filter((r) => f(r) !== null && f(r) !== undefined);
  return known.length ? pct(known.filter(f).length, known.length) : "–";
}
const header = [
  "| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |",
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
];
const lines = [
  `# Agent tests: ${round}`,
  "",
  `Run ${ranAt ?? now}${ranAt ? `, scored again ${now}` : ""} by \`npm run evals:agents\` (\`scripts/eval-agents.mjs\`; set-ups and jobs in \`evals/agents.mjs\`). Each run's transcript, files and score are in this folder.`,
  "",
  "**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.",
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
    ...(r.t.shadcn?.skill ? ["Used shadcn's skill"] : []),
    ...(r.t.shadcn?.mcp.length ? [`Used shadcn's MCP: ${r.t.shadcn.mcp.join(", ")}`] : []),
    ...(r.t.shadcn?.cli.length ? [`Ran shadcn: ${r.t.shadcn.cli.join("; ").slice(0, 200)}`] : []),
    ...(r.t.morphMcp?.length ? [`Used morph-ds's MCP: ${r.t.morphMcp.join("; ").slice(0, 300)}`] : []),
    ...(r.t.addedComponents?.length ? [`Ran: ${r.t.addedComponents.join("; ").slice(0, 200)}`] : []),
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
