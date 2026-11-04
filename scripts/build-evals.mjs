// Writes evals/tests/<id>.md: one self-contained brief per AI test, to give to a fresh
// agent. The brief reads as an ordinary job, never as a test, because being told it is
// being tested can change how a model behaves. Run after changing evals/tests.mjs,
// evals/docs or public/llms.txt: npm run evals:build.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { root } from "./lib/css.mjs";

const base = fileURLToPath(root);
const { tests } = await import(pathToFileURL(join(base, "evals/tests.mjs")).href);
const llms = readFileSync(join(base, "public/llms.txt"), "utf8").trim();

const docsFor = (docs) => {
  if (docs === "none") return null;
  if (docs === "llms") return llms;
  // A component's AI guide on its own (public/guides, from npm run guides:build).
  const guide = /^guide:(.+)$/.exec(docs)?.[1];
  if (guide) return readFileSync(join(base, "public/guides", `${guide}.md`), "utf8").trim();
  const extra = /^llms\+(.+)$/.exec(docs)?.[1];
  const path = extra && join(base, "evals/docs", extra);
  if (!path || !existsSync(path)) throw new Error(`unknown docs "${docs}"`);
  // The test's own section replaces the built one of the same name (so a brief describes
  // one API, not two), and goes with the other components, before the rules.
  const section = readFileSync(path, "utf8").trim();
  const heading = section.split("\n")[0];
  let body = llms;
  const own = body.indexOf(`\n${heading}\n`);
  if (own !== -1) {
    const next = body.slice(own + 1).search(/\n#{2,3} /);
    body = body.slice(0, own) + (next === -1 ? "" : body.slice(own + 1 + next));
  }
  const at = body.indexOf("\n## Rules for agents");
  return at === -1 ? `${body}\n\n${section}` : `${body.slice(0, at)}\n${section}\n${body.slice(at)}`;
};

const out = join(base, "evals/tests");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// A test measures understanding only if its task isn't in the guide's examples: no quoted
// phrase from the task may appear there.
for (const test of tests) {
  const guide = /^guide:(.+)$/.exec(test.docs)?.[1];
  if (!guide) continue;
  const text = readFileSync(join(base, "public/guides", `${guide}.md`), "utf8");
  const examples = text.slice(text.indexOf("## Examples"), text.indexOf("\n## ", text.indexOf("## Examples") + 1));
  const shared = [...test.task.matchAll(/"([^"\n]{4,})"/g)].map((m) => m[1]).filter((p) => examples.includes(p));
  if (shared.length) throw new Error(`${test.id}: the task shares ${shared.map((p) => `"${p}"`).join(", ")} with the ${guide} guide's examples`);
}

for (const test of tests) {
  const docs = docsFor(test.docs);
  const brief = [
    `You are working in a product's codebase: a TypeScript app built with React 19, Next.js 16 and Tailwind CSS v4. It uses a design system whose components are installed in \`components/ui\`${docs ? "; its reference for AI tools is at the end of this message" : ". Its documentation isn't available to you here"}.`,
    "",
    "## Task",
    "",
    test.task,
    "",
    "## How to answer",
    "",
    `Write the complete file \`${test.file}\`. Reply with that file in one \`\`\`tsx code block. Don't ask questions: where something is unclear, decide, and say what you decided in a one-line comment in the code. Use only what the app already has: react, next, lucide-react, motion, and the design system (\`@/components/ui/...\`, with \`cn\` from \`@/lib/cn\`).`,
    ...(docs ? ["", "## The design system's reference for AI tools", "", docs] : []),
    "",
  ].join("\n");
  writeFileSync(join(out, `${test.id}.md`), brief);
  mkdirSync(join(base, "evals/runs", test.id), { recursive: true });
}

console.log(`Wrote ${tests.length} briefs to evals/tests: ${readdirSync(out).join(", ")}`);
