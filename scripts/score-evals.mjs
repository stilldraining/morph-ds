// Scores the AI tests: every reply saved in evals/runs/<test>/<model>-<n>.md (or .tsx)
// against its test in evals/tests.mjs. For each reply it checks that the code
// type-checks against the system (or the stand-in for an API not built yet), counts
// rule problems with the same rule check the system uses, runs the test's checks, and
// notes details remembered from other systems. Writes evals/results.md.
//
//   npm run evals:score               score every saved reply
//   npm run evals:score -- --reference   score the reference answers too (proves the tests)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import ts from "typescript";

import { analyse, safe } from "./lib/answer.mjs";
import { root } from "./lib/css.mjs";

const base = fileURLToPath(root);
const { tests } = await import(pathToFileURL(join(base, "evals/tests.mjs")).href);
const withReference = process.argv.includes("--reference");
const work = join(base, "evals/.work");
rmSync(work, { recursive: true, force: true });

/** The code in a reply: a .tsx file as it is, or the longest code block in a .md reply. */
function codeOf(path) {
  const text = readFileSync(path, "utf8");
  if (extname(path) !== ".md") return text;
  const blocks = [...text.matchAll(/```[ \t]*(?:tsx|jsx|ts|typescript|javascript|js)?[^\n]*\n([\s\S]*?)```/g)].map((m) => m[1]);
  return blocks.sort((x, y) => y.length - x.length)[0] ?? null;
}

// The project's compiler settings, so answers are checked as if they lived in the app.
const config = ts.readConfigFile(join(base, "tsconfig.json"), ts.sys.readFile).config;
const parsed = ts.parseJsonConfigFileContent(config, ts.sys, base);
const compilerOptions = { ...parsed.options, incremental: false, tsBuildInfoFile: undefined, noEmit: true };

/** Type errors per file, for one test's answers together. A test's stub stands in for its unbuilt API. */
function typeErrors(files, stub) {
  const options = { ...compilerOptions, paths: { ...(stub ? Object.fromEntries(Object.entries(stub).map(([k, v]) => [k, [v]])) : {}), "@/*": ["./*"] } };
  const program = ts.createProgram([...files, join(base, "next-env.d.ts")], options);
  return Object.fromEntries(
    files.map((file) => {
      const sf = program.getSourceFile(file);
      const diags = sf ? [...program.getSyntacticDiagnostics(sf), ...program.getSemanticDiagnostics(sf)] : [];
      return [file, diags.map((d) => `line ${d.file ? d.file.getLineAndCharacterOfPosition(d.start ?? 0).line + 1 : "?"}: ${ts.flattenDiagnosticMessageText(d.messageText, " ").slice(0, 160)}`)];
    }),
  );
}

const rows = [];
for (const test of tests) {
  const runDir = join(base, "evals/runs", test.id);
  const runs = existsSync(runDir) ? readdirSync(runDir).filter((f) => /\.(md|tsx)$/.test(f)).map((f) => ({ name: basename(f, extname(f)), path: join(runDir, f) })) : [];
  const reference = join(base, "evals/reference", `${test.reference ?? test.id}.tsx`);
  if (withReference && existsSync(reference)) runs.unshift({ name: "reference", path: reference });
  if (!runs.length) continue;

  const dir = join(work, test.id);
  mkdirSync(dir, { recursive: true });
  const answers = runs.map((run) => {
    const code = codeOf(run.path);
    const file = join(dir, `${run.name}.tsx`);
    if (code !== null) writeFileSync(file, code);
    return { ...run, code, file };
  });
  const written = answers.filter((a) => a.code !== null);
  // A test that only records which API shape agents reach for is not type-checked.
  const errors = test.family ? {} : typeErrors(written.map((a) => a.file), test.stub);
  const rules = written.length
    ? JSON.parse(execFileSync(process.execPath, [join(base, "scripts/check-rules.mjs"), "--files", ...written.map((a) => a.file)], { cwd: base, encoding: "utf8" }))
    : [];

  for (const answer of answers) {
    const model = answer.name === "reference" ? "reference" : answer.name.replace(/-\d+$/, "");
    if (answer.code === null) {
      rows.push({ test, run: answer.name, model, extracted: false });
      continue;
    }
    const a = analyse(answer.code);
    const ruleProblems = (rules.find((r) => r.file === answer.file)?.problems ?? []).map((p) => p.replace(/^[^ ]+:(\d+)\s+/, "line $1: "));
    const checks = (test.checks ?? []).map(([label, fn]) => ({ label, pass: safe(fn, a) }));
    rows.push({
      test,
      run: answer.name,
      model,
      extracted: true,
      types: test.family ? null : errors[answer.file] ?? [],
      rules: ruleProblems,
      checks,
      recall: (test.recall ?? []).filter(([, fn]) => safe(fn, a)).map(([label]) => label),
      family: (test.family ?? []).filter(([, fn]) => safe(fn, a)).map(([label]) => label),
    });
  }
}

/* ---------- The report ---------- */
const lines = [
  "# AI test results",
  "",
  `Scored ${new Date().toISOString().slice(0, 16).replace("T", " ")} from \`evals/runs\` by \`npm run evals:score\`. How the tests work: \`evals/README.md\`.`,
  "",
  "- **Types**: errors when the answer is type-checked against the system (or a stand-in for an API not built yet). 0 means it compiles.",
  "- **Rules**: problems found by the system's own rule check (`scripts/check-rules.mjs`), as product code.",
  "- **Task**: the test's checks that passed.",
  "- **Remembered**: details from other libraries that this system doesn't have.",
  "",
];
if (!rows.length) lines.push("No replies saved yet. Put them in `evals/runs/<test>/<model>-<n>.md`.");

for (const test of tests) {
  const mine = rows.filter((r) => r.test === test);
  if (!mine.length) continue;
  lines.push(`## ${test.title} (\`${test.id}\`)`, "", `*${test.question}*`, "");
  if (test.family) {
    lines.push("| Run | Reached for | Rules |", "| --- | --- | --- |");
    for (const r of mine) lines.push(`| ${r.run} | ${r.extracted ? r.family.join(", ") || "something else" : "no code block"} | ${r.extracted ? r.rules.length : "–"} |`);
  } else {
    lines.push("| Run | Types | Rules | Task | Remembered |", "| --- | --- | --- | --- | --- |");
    for (const r of mine) {
      if (!r.extracted) { lines.push(`| ${r.run} | no code block | – | – | – |`); continue; }
      const passed = r.checks.filter((c) => c.pass).length;
      lines.push(`| ${r.run} | ${r.types.length} | ${r.rules.length} | ${passed}/${r.checks.length} | ${r.recall.join(", ") || "–"} |`);
    }
    // Per model, once a test has several runs of it.
    const models = [...new Set(mine.filter((r) => r.extracted && r.model !== "reference").map((r) => r.model))];
    if (models.some((m) => mine.filter((r) => r.model === m).length > 1)) {
      lines.push("", "| Model | Runs | Compiled | Mean rule problems | Mean task |", "| --- | --- | --- | --- | --- |");
      for (const m of models) {
        const rs = mine.filter((r) => r.model === m && r.extracted);
        const mean = (f) => (rs.reduce((s, r) => s + f(r), 0) / rs.length).toFixed(1);
        lines.push(`| ${m} | ${rs.length} | ${rs.filter((r) => r.types.length === 0).length}/${rs.length} | ${mean((r) => r.rules.length)} | ${mean((r) => r.checks.filter((c) => c.pass).length)}/${rs[0].checks.length} |`);
      }
    }
  }
  const details = mine.filter((r) => r.extracted && (r.types?.length || r.rules.length || r.checks.some((c) => !c.pass)));
  for (const r of details) {
    lines.push("", `<details><summary>${r.run}: what went wrong</summary>`, "");
    for (const t of r.types ?? []) lines.push(`- Type: ${t}`);
    for (const p of r.rules) lines.push(`- Rule: ${p}`);
    for (const c of r.checks.filter((c) => !c.pass)) lines.push(`- Task: ${c.label}`);
    lines.push("", "</details>");
  }
  lines.push("");
}

writeFileSync(join(base, "evals/results.md"), lines.join("\n"));
for (const r of rows) {
  const summary = !r.extracted
    ? "no code block"
    : r.test.family
      ? `reached for: ${r.family.join(", ") || "something else"}`
      : `types ${r.types.length}, rules ${r.rules.length}, task ${r.checks.filter((c) => c.pass).length}/${r.checks.length}${r.recall.length ? `, remembered: ${r.recall.join(", ")}` : ""}`;
  console.log(`${r.test.id.padEnd(12)} ${r.run.padEnd(16)} ${summary}`);
}
console.log(`\n${rows.length} replies scored; report in ${relative(base, join(base, "evals/results.md"))}`);
