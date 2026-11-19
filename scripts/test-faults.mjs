// Proves the install checks catch what they were built to catch. Each fault is written into
// morph-ds (cli/), its JavaScript converter (scripts/lib/javascript.mjs), the built registry or
// the docs, one at a time; the check that should catch it runs, and must fail with the words
// that say why, not just fail. The checks first run clean, so one that already fails can't
// pass for a catch. Every file is put back after each fault, and on Ctrl+C.
//
//   npm run registry:faults                all of them, about half an hour
//   npm run registry:faults -- monorepo    only those whose names hold a word
//
// Run it when morph-ds, its converter or registry:test change. A fault whose code has since
// changed can't be written; it says so, and the run fails until the fault is brought up to date.
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = join(import.meta.dirname, "..");
const started = performance.now();
const seconds = (from) => `${((performance.now() - from) / 1000).toFixed(0)}s`;

const cli = "cli/morph-ds.mjs";
const converter = "scripts/lib/javascript.mjs";
/** The converter checks each copy against Babel's own conversion; these turn that off, so only the install test is left to catch a bad copy. */
const converterCheckOff = [
  ["actual = program(out, false);", 'actual = "";'],
  ["if (actual !== program(source, true)) throw new Error(", "if (false) throw new Error("],
];
/** The Button's guide shipped as it was before 2026-10-27: a registry:file with a fixed target. */
function guideShippedTheOldWay(text) {
  const registry = JSON.parse(text);
  const guide = registry.items.find((i) => i.name === "button")?.files.find((f) => f.path.endsWith(".md"));
  if (!guide) return text;
  Object.assign(guide, { type: "registry:file", target: "components/ui/button.md" });
  return JSON.stringify(registry, null, 2) + "\n";
}

/**
 * Each fault: its name; the file it breaks, and how (text, what it becomes, how many times the
 * text is there), or an edit; the check that must catch it; the words that check must say; and
 * whether the registry is rebuilt with the fault in place before the check runs.
 */
const faults = [
  // morph-ds: the project's own folders, aliases and settings.
  { name: "imports aren't rewritten to the project's aliases", file: cli, breaks: [[".filter(([from, to]) => from !== to)", ".filter(() => false)"]], caughtBy: "registry:test", says: ["The install with morph-ds, in a T3 app", "was installed changed"] },
  { name: "tsconfig references aren't followed", file: cli, breaks: [["if (!options.paths) {", "if (false) {"]], caughtBy: "registry:test", says: ["morph-ds, in a Vite-style app", "failed:"] },
  { name: "tsconfig extends isn't followed", file: cli, breaks: [["for (const parent of [config.extends ?? []].flat()) {", "for (const parent of []) {"]], caughtBy: "registry:test", says: ["morph-ds, in a Vite-style app", "failed:"] },
  { name: "paths are read from the project folder, not the file naming them", file: cli, breaks: [["pathsBase: options.baseUrl ?? options.pathsFrom", "pathsBase: options.baseUrl ?? dir"]], caughtBy: "registry:test", says: ["morph-ds, in a Vite-style app", "failed:"] },
  { name: "a monorepo's ui package isn't switched to", file: cli, breaks: [["if (!same(home, packageRoot(project.dir))) {", "if (false) {"]], caughtBy: "registry:test", says: ["morph-ds, in a monorepo", "failed:"] },
  { name: "packages install where the command ran, not where the files went", file: cli, breaks: [['cwd: project.dir, stdio: "inherit"', 'cwd, stdio: "inherit"', 2]], caughtBy: "registry:test", says: ["packages/ui/package.json doesn't have"] },
  { name: "packages are saved as ranges", file: cli, breaks: [['npm: ["install", "--save-exact"]', 'npm: ["install"]']], caughtBy: "registry:test", says: ["not exactly"] },
  { name: "a Tailwind prefix isn't caught", file: cli, breaks: [["if (prefix) fail(", "if (false) fail("]], caughtBy: "registry:test", says: ["gets these wrong", "a Tailwind prefix"] },
  { name: "the registry named as { url } isn't read", file: "cli/registry.mjs", breaks: [['const named = typeof entry === "string" ? entry : entry?.url;', "const named = entry;"]], caughtBy: "registry:test", says: ["gets these wrong", "as { url }"] },
  { name: "a ui package with no components.json isn't caught", file: cli, breaks: [["if (!project.components) {", "if (false) {"]], caughtBy: "registry:test", says: ["gets these wrong", "a workspace package with no components.json"] },
  { name: "a kind of file it doesn't know lands in the ui folder", file: cli, breaks: [['?? [];\n    if (!folder) fail(', '?? [uiDir, "components/ui/"];\n    if (!folder) fail(']], caughtBy: "registry:test", says: ["gets these wrong", "a kind of file morph-ds doesn't place"] },
  { name: "without components.json, the one tsconfig path isn't the root alias", file: cli, breaks: [["roots.length === 1 ? roots[0].slice(0, -2) : null", "null"]], caughtBy: "registry:test", says: ["gets these wrong", "the one path tsconfig maps"] },
  { name: "a folder alias is matched as itself, not as a file in it", file: cli, breaks: [["const probe = `${alias}/_`;", "const probe = alias;"], ["dirname(resolve(project.pathsBase, best.target))", "resolve(project.pathsBase, best.target)"]], caughtBy: "registry:test", says: ["gets these wrong", "of two paths an alias matches"] },
  { name: "files are written as they're placed, so a refusal leaves some behind", file: cli, breaks: [["const inside = relative(project.dir, to);", 'mkdirSync(dirname(to), { recursive: true });\n      if (!relative(project.dir, to).startsWith("..")) writeFileSync(to, file.content);\n      const inside = relative(project.dir, to);']], caughtBy: "registry:test", says: ["gets these wrong", "not even the files before it"] },
  // morph-ds: JavaScript projects.
  { name: "a JavaScript project gets the TypeScript files", file: cli, breaks: [["if (!project.javascript) return file;", "return file;"]], caughtBy: "registry:test", says: ["The install with morph-ds, in a JavaScript project", "landed too"] },
  { name: "a jsconfig.json alone isn't taken as JavaScript", file: cli, breaks: [['basename(config) === "jsconfig.json"', "false"]], caughtBy: "registry:test", says: ["gets these wrong", "a jsconfig.json and no tsconfig.json means JavaScript"] },
  { name: '"tsx" in components.json is ignored', file: cli, breaks: [['typeof components?.tsx === "boolean" ? !components.tsx : ', ""]], caughtBy: "registry:test", says: ["gets these wrong", '"tsx" in components.json decides'] },
  // morph-ds: the note in AGENTS.md that sends AI coding tools to the guides.
  { name: "the note is written without asking", file: cli, breaks: [['else if (options["--agents-md"] || hasAgentsBlock(agentsText)) addNote = true;', "else if (true) addNote = true;"]], caughtBy: "registry:test", says: ["an AGENTS.md was written, though no one asked for the note"] },
  { name: "a project with a CLAUDE.md never imports the note", file: cli, breaks: [["const claude = claudeFiles.map((c) => ({ ...c,", "const claude = [].map((c) => ({ ...c,"]], caughtBy: "registry:test", says: ["gets these wrong", "the note is imported from it once"] },
  { name: "the note is added again instead of updated", file: "cli/agents-md.mjs", breaks: [["if (block.test(text)) return text.replace(block, () => ours);", "if (false) return text.replace(block, () => ours);"]], caughtBy: "registry:test", says: ["gets these wrong", "updated in place, never twice"] },
  { name: "the note names the ui folder from its package, not from where it runs", file: cli, breaks: [["agentsBlock({ ui: show(uiDir),", 'agentsBlock({ ui: relative(project.dir, uiDir).replaceAll("\\\\", "/"),']], caughtBy: "registry:test", says: ["apps/web/AGENTS.md isn't morph-ds's note for this project"] },
  { name: "a missing JavaScript copy goes unnoticed", file: cli, breaks: [["if (/\\.tsx?$/.test(file.path)) fail(`${item.name}: the registry has no JavaScript copy", "if (false) fail(`${item.name}: the registry has no JavaScript copy"]], caughtBy: "registry:test", says: ["gets these wrong", "a registry with no JavaScript copies"] },
  // The check: it fails on what it finds, leaves the system's own files out, and reads the JSX.
  { name: "the check passes whatever it finds", file: cli, breaks: [["if (problems.length) {", "if (false) {"]], caughtBy: "registry:test", says: ["morph-ds check, with", "doesn't catch the planted file's"] },
  { name: "the check reads the system's ui folder as the project's code", file: cli, breaks: [["if (ignored.has(basename(path)) || (uiDir && same(path, uiDir))) return;", "if (ignored.has(basename(path))) return;"], ["(uiDir && within(uiDir, path)) ||", "false ||"]], caughtBy: "registry:test", says: ["morph-ds check, with", "fresh, it doesn't pass"] },
  { name: "the check reads one of the system's lib helpers as the project's code", file: "cli/rules.mjs", breaks: [['"overlays", "highlight", "package-manager"]', '"overlays", "highlight"]']], caughtBy: "registry:test", says: ["gets these wrong", "exactly the lib files the registry installs"] },
  { name: "the check lets a raw input through where Input is installed", file: "cli/rules.mjs", breaks: [['if (components.has("input")) {', "if (false) {"]], caughtBy: "registry:test", says: ["morph-ds check, with", "doesn't catch the planted file's"] },
  { name: "the check lets a restyled component through", file: "cli/rules.mjs", breaks: [["            if (advice) {", "            if (false) {"]], caughtBy: "registry:test", says: ["morph-ds check, with", "doesn't catch the planted file's"] },
  { name: "the check lets a second primary button through", file: "cli/rules.mjs", breaks: [["    if (list.length < 2 || !list.some((p) => !p.guarded)) continue;", "    continue;"]], caughtBy: "registry:test", says: ["morph-ds check, with", "doesn't catch the planted file's"] },
  { name: "the check lets navigation by a click handler through", file: "cli/rules.mjs", breaks: [["          if (onlyNavigates(handler)) {", "          if (false) {"]], caughtBy: "registry:test", says: ["morph-ds check, with", "doesn't catch the planted file's"] },
  { name: "a restyle problem points to no guide", file: "cli/rules.mjs", breaks: [['if (rule === 22) return { guide: /\\(([\\w-]+)\\.tsx\\)/.exec(message)?.[1] ?? null, section: "rules" };', 'if (rule === 22) return { guide: null, section: "rules" };']], caughtBy: "guides:check", says: ["rule 22 gives no guide"] },
  { name: "a component's motion drifts from its write-up", file: "components/ui/toast.docs.ts", breaks: [['      {\n        part: "words of toasts behind",\n        trigger: "a newer one arrives; the stack fans out",\n        change: "fade out, leaving the card\'s edge; back in when the stack opens",\n        role: "fade",\n      },\n', ""]], caughtBy: "guides:check", says: ["toast: its code moves on the fade role, which its write-up's motion doesn't say"] },
  { name: "the check holds a project to components it doesn't have", file: cli, breaks: [["  const components = new Set(\n", '  const components = new Set(["table", "input"]) || new Set(\n']], caughtBy: "registry:test", says: ["gets these wrong", "only to the components it has"] },
  { name: "the check doesn't notice a guide that doesn't match its component", file: cli, breaks: [["mismatched: guided !== stamp,", "mismatched: false,"]], caughtBy: "registry:test", says: ["gets these wrong", "a component and its guide don't match"] },
  { name: "the Button's guide ships with a stamp that isn't its component's", file: "public/r/button.json", breaks: [["stamp `", "stamp `0", 2]], caughtBy: "registry:test", says: ["morph-ds check, with", "button doesn't start with the comment naming its guide"] },
  { name: "the check doesn't notice a component edited since it was added", file: cli, breaks: [["edited: Boolean(recorded && recorded !== fingerprintOf(text)),", "edited: false,"]], caughtBy: "registry:test", says: ["gets these wrong", "edited since it was added"] },
  { name: "the check's JSON drops the guide sections", file: cli, breaks: [["guide: linkFor(p) });", "guide: null });"]], caughtBy: "registry:test", says: ["check --json doesn't give the planted file's"] },
  { name: "a rule points to a guide section that doesn't explain it", file: "cli/rules.mjs", breaks: [['if (rule === 17) return { guide: "kbd", section: "rules" };', 'if (rule === 17) return { guide: "card", section: "rules" };']], caughtBy: "guides:check", says: ["rule 17 points to card.md#rules, which doesn't name rule 17"] },
  { name: "add doesn't record the code as it wrote it", file: cli, breaks: [["writeFileSync(to, withFingerprint(rewrite(file.content)));", "writeFileSync(to, rewrite(file.content));"]], caughtBy: "registry:test", says: ["doesn't record its fingerprint as written"] },
  { name: "the fingerprint counts a formatter's work as an edit", file: "cli/stamp.mjs", breaks: [["const essence = (source) => withoutHeader(source).replace(", "const essence = (source) => withoutHeader(source) || ("]], caughtBy: "registry:test", says: ["gets these wrong", "edited since it was added"] },
  { name: "the check never reads the JSX, so rules 17 to 19 go unchecked", file: "cli/rules.mjs", breaks: [["if (ts && /", "if (false && /"]], caughtBy: "registry:test", says: ["morph-ds check, with", "doesn't catch the planted file's"] },
  // The JavaScript copies: the converter, its own check, and the built registry.
  { name: "the registry's copy of the Button is stale", file: "public/r/button.json", breaks: [['"javascript": {\n        "path": "components/ui/button.jsx",\n        "content": "', '"javascript": {\n        "path": "components/ui/button.jsx",\n        "content": "// stale\\n']], caughtBy: "registry:test", says: ["missing or out of date for button"] },
  { name: "the converter keeps type annotations, and its own check stops the build", file: converter, breaks: [["cutAnnotation(node, value);", "{}"]], caughtBy: "registry:build", says: ["doesn't parse as JavaScript"] },
  { name: "the converter drops the cn import, and its own check stops the build", file: converter, breaks: [['node.specifiers.every((s) => s.importKind === "type")', 'node.specifiers.every((s) => s.importKind === "type" || s.local.name === "cn")']], caughtBy: "registry:build", says: ["isn't the same program as Babel's own conversion"] },
  { name: "the converter keeps type annotations, with its own check off", file: converter, breaks: [...converterCheckOff, ["cutAnnotation(node, value);", "{}"]], rebuild: true, caughtBy: "registry:test", says: ["The install with morph-ds, in a JavaScript project", "can only be used in TypeScript files"] },
  { name: "the converter drops the cn import, with its own check off", file: converter, breaks: [...converterCheckOff, ['node.specifiers.every((s) => s.importKind === "type")', 'node.specifiers.every((s) => s.importKind === "type" || s.local.name === "cn")']], rebuild: true, caughtBy: "registry:test", says: ["doesn't run in Node", "cn is not defined"] },
  { name: "guides keep their TypeScript examples", file: converter, breaks: [["if (!/```tsx?\\r?\\n/.test(content)) return null;", "return null;"]], rebuild: true, caughtBy: "registry:test", says: ["has a tsx example"] },
  // The docs: one install command, and guides that land beside their components.
  { name: "the README shows shadcn's install command", file: "README.md", breaks: [["npx morph-ds add button\n", "npx morph-ds add button\nnpx shadcn@4.21.5 add @morph-ds/button\n"]], caughtBy: "guides:check", says: ["shows shadcn's install command"] },
  { name: "the Button's guide ships the old way, to a fixed folder", file: "registry.json", edit: guideShippedTheOldWay, caughtBy: "guides:check", says: ["doesn't ship its guide"] },
  // The catalogue: something planned is promised only with what to use until it exists, and every guide keeps its sections.
  { name: "a guide promises a planned component the catalogue doesn't have", file: "components/ui/sheet.docs.ts", breaks: [['use: "Docked panel" }', 'use: "a docked panel, which is planned" }']], caughtBy: "guides:check", says: ["says planned in words"] },
  { name: "one of shadcn's components finds nothing in the catalogue", file: "components/ui/field.docs.ts", breaks: [['aliases: ["form", "form field",', 'aliases: ["form field",']], caughtBy: "guides:check", says: ["shadcn's form finds nothing in the catalogue"] },
  // Recipes: checked as product code, standing in only for what's planned, their pages kept fresh.
  { name: "a recipe styles a button by hand", file: "recipes/list-page.tsx", breaks: [['variant="primary" icon={<Plus />}>', 'variant="primary" icon={<Plus />} className="bg-red-500">']], caughtBy: "rules:check", says: ["list-page.tsx", "rule 3: Tailwind palette colour"] },
  { name: "a recipe stands in for something that isn't planned", file: "recipes/sign-up-form.recipe.ts", breaks: [['standsInFor: ["Checkbox"]', 'standsInFor: ["Tickbox"]']], caughtBy: "guides:check", says: ['stands in for "Tickbox", which lib/planned.ts doesn\'t hold'] },
  { name: "a recipe's page no longer shows it", file: "app/recipes/list-page/page.tsx", breaks: [["return <InvoiceList />;", "return null;"]], caughtBy: "guides:check", says: ["out of date"] },
  { name: "the guides lose a fixed section", file: "scripts/build-guides.mjs", breaks: [['body.changes = list(', 'body.changes = "" && list(']], caughtBy: "guides:check", says: ['"Changes" section would be empty'] },
  // The registry morph-ds carries, and its MCP server.
  { name: "morph-ds carries the registry without the recipes", file: "scripts/bundle-registry.mjs", breaks: [['for (const folder of ["r", "recipes"]) {', 'for (const folder of ["r"]) {']], rebuild: true, caughtBy: "registry:test", says: ["gets these wrong", "the one built here, file for file"] },
  { name: "the MCP writes something besides its answers on stdout", file: "cli/mcp.mjs", breaks: [['const send = (message) => process.stdout.write(JSON.stringify(message) + "\\n");', 'const send = (message) => process.stdout.write(JSON.stringify(message) + "\\n");\n  process.stdout.write("morph-ds MCP ready\\n");']], caughtBy: "registry:test", says: ["morph-ds mcp, with", "something other than its answers on stdout"] },
  { name: "the MCP answers in its own protocol version, not the client's", file: "cli/mcp.mjs", breaks: [["protocolVersion: protocolVersions.includes(asked) ? asked : protocolVersions[0],", "protocolVersion: protocolVersions[0],"]], caughtBy: "registry:test", says: ["morph-ds mcp, with", "initialize doesn't answer in the client's version"] },
  { name: "the MCP hands over the registry's guide when the component is added here", file: "cli/mcp.mjs", breaks: [["} else if (added?.guide) {", "} else if (false) {"]], caughtBy: "registry:test", says: ["morph-ds mcp, with", "isn't the guide beside the Button here"] },
  { name: "the MCP hands a JavaScript project TypeScript examples", file: "cli/mcp.mjs", breaks: [['text = project?.language === "javascript" ? (file?.javascript?.content ?? file?.content) : file?.content;', "text = file?.content;"]], caughtBy: "registry:test", says: ["gets these wrong", "with its examples in JavaScript"] },
  { name: "the MCP doesn't find a component by another name", file: "cli/mcp.mjs", breaks: [["entries.filter((e) => (e.aliases ?? []).some((a) => phrase(a) === key))", "entries.filter(() => false)"]], caughtBy: "registry:test", says: ["morph-ds mcp, with", "saying that's what a drawer is here"] },
  { name: "the MCP's search doesn't say what's added here", file: "cli/mcp.mjs", breaks: [["  if (added) return `**${entry.name}** (added here:", "  if (false) return `**${entry.name}** (added here:"]], caughtBy: "registry:test", says: ["morph-ds mcp, with", "doesn't put the Sheet added here first"] },
  { name: "the MCP's add command ignores the project's package manager", file: "cli/mcp.mjs", breaks: [['const runner = project?.runner ?? "npx";', 'const runner = "npx";']], caughtBy: "registry:test", says: ["gets these wrong", "the way the project's package manager runs things"] },
  { name: "the MCP reads the project without the registry it was started with", file: "cli/mcp.mjs", breaks: [['...(registry && args[0] === "info" ? ["--registry", registry] : [])', "...[]"]], caughtBy: "registry:test", says: ["gets these wrong", "the MCP reads that registry"] },
  { name: "the MCP's check hides what stops it", file: "cli/mcp.mjs", breaks: [["if (result.ok === false && result.error) throw new Refusal(result.error);", ""]], caughtBy: "registry:test", says: ["gets these wrong", "says what it can't do"] },
];

/* ---------- Putting things back, whatever happens ---------- */
const originals = new Map([...new Set(faults.map((f) => f.file))].map((file) => [file, readFileSync(join(base, file), "utf8")]));
const registryState = () => {
  const hash = createHash("sha1");
  for (const name of readdirSync(join(base, "public/r")).sort()) hash.update(name).update(readFileSync(join(base, "public/r", name)));
  return hash.digest("hex");
};
const registryBefore = registryState();
function putBack() {
  for (const [file, text] of originals) if (readFileSync(join(base, file), "utf8") !== text) writeFileSync(join(base, file), text);
}
process.on("SIGINT", () => {
  putBack();
  console.error("\nStopped. Every file is back as it was; run npm run registry:build if public/r was being rebuilt.");
  process.exit(130);
});

function run(line) {
  return new Promise((resolve) => {
    const child = spawn(line, { cwd: base, shell: true, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    child.stdout.on("data", (d) => (output += d));
    child.stderr.on("data", (d) => (output += d));
    child.on("close", (status) => resolve({ status, output }));
  });
}
const tail = (output) => output.trim().split("\n").slice(-8).join("\n      ");

/** The fault's text, or why it can't be written: the code it breaks has changed since. */
function broken(fault) {
  const text = originals.get(fault.file);
  if (fault.edit) {
    const edited = fault.edit(text);
    return edited === text ? { stale: `the edit no longer changes ${fault.file}` } : { text: edited };
  }
  let out = text;
  for (const [from, to, times = 1] of fault.breaks) {
    const found = out.split(from).length - 1;
    if (found !== times) return { stale: `${JSON.stringify(from.slice(0, 60))} is in ${fault.file} ${found} times, not ${times}` };
    out = out.replaceAll(from, () => to);
  }
  return { text: out };
}

const words = process.argv.slice(2);
const chosen = faults.filter((fault) => !words.length || words.some((word) => fault.name.includes(word)));
const checks = [...new Set(chosen.map((fault) => fault.caughtBy).filter((check) => check !== "registry:build"))];
let failed = 0;
try {
  // The checks must pass as they are, or a fault's "catch" would prove nothing.
  console.log(`First, ${checks.join(" and ")} with nothing broken:`);
  for (const check of checks) {
    const from = performance.now();
    const clean = await run(`npm run ${check}`);
    if (clean.status !== 0) {
      console.error(`  ${check} fails with nothing broken, so no fault can be proven:\n      ${tail(clean.output)}`);
      process.exit(1);
    }
    console.log(`  ${check} passes (${seconds(from)})`);
  }

  console.log(`\nThen ${chosen.length} faults, one at a time:`);
  for (const fault of chosen) {
    const from = performance.now();
    const { text, stale } = broken(fault);
    if (stale) {
      failed++;
      console.log(`  STALE   ${fault.name}: ${stale}. Bring this fault up to date in scripts/test-faults.mjs.`);
      continue;
    }
    writeFileSync(join(base, fault.file), text);
    let result;
    if (fault.rebuild) {
      const build = await run("npm run registry:build");
      if (build.status !== 0) result = { status: 0, output: `the registry didn't build with this fault, so ${fault.caughtBy} never ran:\n${build.output}` };
    }
    result ??= await run(`npm run ${fault.caughtBy}`);
    putBack();
    // A fault in the converter or the built registry leaves public/r to rebuild.
    if (fault.rebuild || fault.caughtBy === "registry:build" || fault.file.startsWith("public/r/")) await run("npm run registry:build");
    const said = fault.says.every((words) => result.output.includes(words));
    if (result.status !== 0 && said) {
      console.log(`  caught  ${fault.name}  (${fault.caughtBy}: "${fault.says.at(-1)}", ${seconds(from)})`);
    } else {
      failed++;
      const why = result.status === 0 ? `${fault.caughtBy} passed` : `${fault.caughtBy} failed, but without saying ${fault.says.map((w) => `"${w}"`).join(" and ")}`;
      console.log(`  MISSED  ${fault.name}: ${why}\n      ${tail(result.output)}`);
    }
  }
} finally {
  putBack();
  const back = [...originals].every(([file, text]) => readFileSync(join(base, file), "utf8") === text);
  if (registryState() !== registryBefore) await run("npm run registry:build");
  const registryBack = registryState() === registryBefore;
  console.log(`\nEvery file is back as it was: ${back ? "yes" : "NO"}. public/r is as it was: ${registryBack ? "yes" : "NO, run npm run registry:build"}.`);
  if (!back || !registryBack) failed++;
}
if (failed) {
  console.error(`${failed} of ${chosen.length} faults weren't proven (${seconds(started)}).`);
  process.exit(1);
}
console.log(`All ${chosen.length} faults caught, each for the right reason (${seconds(started)}).`);
