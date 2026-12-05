// Enforces the design system's rules on its own source: every rule on the components, the
// rules for product code on the app, the demos and the guides' examples. The rules themselves
// are cli/rules.mjs, the same engine `npx morph-ds check` runs in people's projects, so the
// two can't drift apart; it lists them.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import ts from "typescript";

import { checkSource, durationsIn, rootLayoutProblem } from "../cli/rules.mjs";
import { root } from "./lib/css.mjs";

const base = fileURLToPath(root);
const durations = durationsIn(readFileSync(join(base, "app/globals.css"), "utf8"));
// Rule 21: the system's own product code (the app, the demos, the guides' examples) has every component.
const allComponents = new Set(
  readdirSync(join(base, "components/ui"))
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(/\.tsx$/, "")),
);

// components/ui is the published surface and gets every rule. The app shell may
// import Next and its own CSS, but still follows the visual rules.
const targets = [
  { dir: "components/ui", strict: true, cssImports: false },
  { dir: "components/demo", strict: false, cssImports: false },
  { dir: "app", strict: false, cssImports: true }, // the root layout imports globals.css
  // The recipes: whole screens, as product code.
  { dir: "recipes", strict: false, cssImports: false },
  // The AI guides' examples, as product code: a guide must not show code that breaks the rules.
  { dir: "lib/generated/guide-examples", strict: false, cssImports: false },
];

const roleOf = (where) =>
  where === "components/ui/icon.tsx" ? "icon" : where === "components/ui/motion-root.tsx" ? "motion-root" : where.endsWith(".docs.ts") ? "docs" : null;

/*
 * The docs' stage sets the motion policy for what it shows, as MotionRoot does for an app: its own
 * controls jump while slow motion runs, and the toast stack follows its Reduced motion switch. So
 * MotionConfig is allowed there (rule 14), and nowhere else outside MotionRoot.
 */
const setsMotionPolicy = new Set(["app/(docs)/components/[name]/stage.tsx", "app/(docs)/components/[name]/stage-toaster.tsx"]);

/** One file's problems, as "path:line  rule N: message (snippet)". */
function checkFile(path, { strict, cssImports, components = allComponents }) {
  const where = relative(base, path).replaceAll("\\", "/");
  return checkSource(readFileSync(path, "utf8"), { file: where, durations, strict, cssImports, next: true, ts, role: roleOf(where), components })
    .filter((p) => !(setsMotionPolicy.has(where) && p.rule === 14 && /<MotionConfig/.test(p.snippet)))
    .map((p) => `${relative(base, path)}:${p.line}  rule ${p.rule}: ${p.message} (${p.snippet})`);
}

// --files a.tsx b.tsx: check just these files as product code and print the problems as JSON.
// --components table,input (before --files): the components the answers' project had, for rule 21; none without it,
// so an answer is never held to a component it didn't have (the AI tests' answers, scored in evals/).
const only = process.argv.indexOf("--files");
if (only !== -1) {
  const named = process.argv.indexOf("--components");
  const components = new Set(named !== -1 && named < only ? process.argv[named + 1].split(",").filter(Boolean) : []);
  const results = process.argv.slice(only + 1).map((file) => ({ file, problems: checkFile(resolve(file), { strict: false, cssImports: false, components }) }));
  console.log(JSON.stringify(results));
  process.exit(0);
}

const problems = [];
let scanned = 0;

for (const { dir, strict, cssImports } of targets) {
  if (!existsSync(join(base, dir))) continue; // e.g. no components yet
  const files = readdirSync(join(base, dir), { recursive: true }).filter((f) => /\.tsx?$/.test(f));
  for (const file of files) {
    scanned++;
    problems.push(...checkFile(join(base, dir, file), { strict, cssImports }));
  }
}

// Rule 14: the reduced-motion policy is set once, at the root of the app.
const layout = join(base, "app", "layout.tsx");
const layoutProblem = existsSync(layout) && rootLayoutProblem(readFileSync(layout, "utf8"));
if (layoutProblem) problems.push(`app/layout.tsx  ${layoutProblem}`);

if (problems.length) {
  console.error(`${problems.length} rule violation${problems.length === 1 ? "" : "s"}:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`Checked ${scanned} files against the design rules: no violations.`);
