#!/usr/bin/env node
// morph-ds: adds the design system's components to a project.
//
//   npx morph-ds add button sheet     the components, with everything they need
//   npx morph-ds list                 what can be added
//   npx morph-ds check                the project's own code, against the system's rules
//
// It reads the system's registry, from the project's components.json
// ("registries": { "@morph-ds": ".../r/{name}.json" }) or --registry. Files land in the
// project's own folders: the ui and lib aliases its components.json names ("@/components/ui"
// and "@/lib" without one), found through tsconfig's paths (jsconfig's, in a JavaScript
// project) as TypeScript finds them, and the files' imports of each other are rewritten to
// those aliases. When the ui alias points into another package of a workspace, everything
// lands in that package, by its own components.json. A JavaScript project ("tsx": false in
// components.json, or a jsconfig.json and no tsconfig.json) gets each file's JavaScript copy,
// which the registry carries beside its TypeScript: .jsx and .js files, and guides whose
// examples are JavaScript. The theme lands in its own file, morph-ds.css, imported once from
// the project's main stylesheet, so the system's tokens stay in one file instead of being
// merged into the project's own CSS. Setting a project up, it offers a note in AGENTS.md that
// sends AI coding tools to the guides (agents-md.mjs), and keeps that note up to date after.
// The check reads the project's own code with the rules in rules.mjs, the same engine the system
// checks itself with, as product code: the system's installed files are left out.
// Only Node's own modules: nothing to install before it runs.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { createInterface } from "node:readline/promises";
import { pathToFileURL } from "node:url";

import { agentsBlock, claudeFiles, hasAgentsBlock, importsAgents, withAgentsBlock, withAgentsImport } from "./agents-md.mjs";
import { guideSections } from "./guide-sections.mjs";
import { namespace, readItem, registryOf, RegistryError, locationOf } from "./registry.mjs";
import { checkSource, durationsIn, guideOf, rootLayoutProblem, systemLibFiles } from "./rules.mjs";
import { fingerprintOf, guideStamp, headerStamp, installedFingerprint, withFingerprint } from "./stamp.mjs";

/** Ends a run. It sets the exit code and lets Node finish, rather than cutting it off with process.exit, which can crash on Windows while a request is still closing. */
class Stop extends Error {}

/** One version, the package's own: npm always ships package.json beside the command. */
const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));

const help = `morph-ds ${version}: adds the morph-ds design system's components to a project.

  npx morph-ds add <component...>   add components, with the theme and everything they need
  npx morph-ds list                 list what can be added
  npx morph-ds check [path...]      check the project's own code against the system's rules
                                    (default: all of it; fails when anything breaks one)
  npx morph-ds info                 what morph-ds sees here: folders, components added, the note
  npx morph-ds mcp                  serve the system to AI tools over MCP (stdio), read-only

Files go to the folders components.json's aliases name (ui, lib), else @/components/ui and @/lib.
A JavaScript project gets them as .jsx and .js files.

Options
  --registry <url>   the registry, as ".../r/{name}.json" (default: components.json's "${namespace}" entry,
                     else the one this morph-ds carries)
  --cwd <dir>        the project (default: here)
  --overwrite        replace files that are already there
  --skip-install     write the files, but don't install their npm packages
  --agents-md        add the note in AGENTS.md that sends AI coding tools to the guides, without asking
  --no-agents-md     don't add it (setting a project up, morph-ds asks)
  --json             check and info: the result as JSON (for check, each problem with its rule, fix and the
                     guide section that explains it); what stops either is JSON too`;

/** The project: --cwd, or here. */
let cwd = process.cwd();
/** --json: the result, and anything that stops the command, as JSON. */
let json = false;

async function main() {
  /* ---------- Arguments: a command, names, and only the options above ---------- */
  const valued = ["--registry", "--cwd"];
  const switches = ["--overwrite", "--skip-install", "--agents-md", "--no-agents-md", "--json", "--help", "--version"];
  const options = {};
  const words = [];
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith("-")) {
      words.push(argv[i]);
      continue;
    }
    // --cwd ../app and --cwd=../app both work.
    const [name, inline] = argv[i].split(/=(.*)/s);
    if (switches.includes(name) && inline === undefined) options[name] = true;
    else if (valued.includes(name)) {
      const value = inline ?? argv[++i];
      if (!value || value.startsWith("--")) fail(`${name} needs a value, for example: ${name === "--cwd" ? "--cwd ../my-app" : "--registry <url>/r/{name}.json"}`);
      options[name] = value;
    } else fail(`Unknown option ${argv[i]}.\n\n${help}`);
  }
  const [command, ...names] = words;

  if (options["--version"]) exit(version);
  if (!command || options["--help"] || command === "help") exit(help);
  if (options["--agents-md"] && options["--no-agents-md"]) fail("--agents-md and --no-agents-md say opposite things; pass one of them.");

  if (options["--json"] && !["check", "info"].includes(command)) fail("--json is for morph-ds check and morph-ds info.");
  json = Boolean(options["--json"]);
  cwd = resolve(options["--cwd"] ?? process.cwd());
  if (!existsSync(cwd)) fail(`There's no folder at ${cwd}.`);
  // The MCP server runs until its host closes it, reading the project and registry as these commands do.
  if (command === "mcp") {
    if (names.length) fail(`morph-ds mcp takes no names; it serves the whole system.`);
    const { serve } = await import("./mcp.mjs");
    await serve({ cwd, registry: options["--registry"], version });
    throw new Stop();
  }
  // The check reads the project only: no registry.
  if (command === "check") await check(names);
  if (command === "info") info(options["--registry"]);

  /* ---------- Where the registry is ---------- */
  const source = registryOf({ option: options["--registry"], components: readJson(join(cwd, "components.json")) });
  if (!source) {
    fail(
      `Where's the registry? Pass --registry <url> (".../r/{name}.json"), or name it in components.json:\n` +
        `  "registries": { "${namespace}": "<registry URL>/r/{name}.json" }`,
    );
  }
  const urlOf = (name) => locationOf(source.template, name);
  async function fetchItem(name) {
    try {
      return await readItem(source.template, name);
    } catch (error) {
      if (error instanceof RegistryError) fail(error.message);
      throw error;
    }
  }

  if (command === "list") {
    const index = await fetchItem("registry");
    if (!index) fail(`No registry index at ${urlOf("registry")}.`);
    const shown = (index.items ?? []).filter((i) => i.type === "registry:ui");
    const width = Math.max(0, ...shown.map((i) => i.name.length));
    exit(shown.map((i) => `  ${i.name.padEnd(width)}  ${i.title ?? ""}`).join("\n") + "\n\nAdd one: npx morph-ds add button");
  }
  if (command !== "add") fail(`Unknown command "${command}".\n\n${help}`);
  if (!names.length) fail("Which components? For example: npx morph-ds add button");

  /* ---------- The project: its folders, by its own aliases ---------- */
  let project = projectAt(cwd);
  let aliases = aliasesOf(project);
  let uiDir = folderOf(project, aliases.ui);
  // An alias no path names may start with a workspace package ("@workspace/ui/components"), linked in node_modules.
  const home = uiDir ? packageRoot(uiDir) : workspacePackage(project, aliases.ui);
  if (!home) fail(`The ui alias "${aliases.ui}" doesn't lead to a folder: no path in tsconfig.json matches it, and it isn't a workspace package in node_modules.`);
  if (!same(home, packageRoot(project.dir))) {
    // A monorepo: the components live in the package the ui alias points into, by that package's own settings.
    project = projectAt(home);
    if (!project.components) {
      fail(
        `The ui alias "${aliases.ui}" points into ${show(home)}, which has no components.json of its own. ` +
          `Add one there naming its aliases (ui and lib), as shadcn's monorepo setup does, then run this again.`,
      );
    }
    aliases = aliasesOf(project);
    uiDir = folderOf(project, aliases.ui);
    if (!uiDir) fail(`${show(join(project.dir, "components.json"))}'s ui alias "${aliases.ui}" doesn't match a path in its tsconfig.json.`);
  }
  const libDir = folderOf(project, aliases.lib);
  if (!libDir) fail(`The lib alias "${aliases.lib}" doesn't match a path in tsconfig.json.`);
  // The components import the lib files, so both belong to one package, whose package.json gets their npm packages.
  if (!same(packageRoot(libDir), packageRoot(uiDir))) fail(`The ui alias "${aliases.ui}" and the lib alias "${aliases.lib}" point into different packages; the components need both in one.`);

  /* ---------- Its stylesheet, and its package manager ---------- */
  const stylesheet = stylesheetOf(project);
  if (!stylesheet)
    fail(
      `The system needs Tailwind CSS v4. No stylesheet here imports it ('@import "tailwindcss";'); add one, or name it in components.json's "tailwind.css".`,
    );
  // The components' classes have no prefix, so a project that prefixes Tailwind's would get them unstyled.
  const prefix = project.components?.tailwind?.prefix || readFileSync(stylesheet, "utf8").match(/@import\s+["']tailwindcss["'][^;\n]*\bprefix\((\w+)\)/)?.[1];
  if (prefix) fail(`This project gives Tailwind's classes a prefix (${prefix}), and the system's components are written without one, so they would show unstyled.`);

  const manager = managerOf(project.dir);

  /* ---------- The components and everything they depend on, in order ---------- */
  const items = [];
  const seen = new Set();
  async function collect(name) {
    const bare = name.replace(new RegExp(`^${namespace}/`), "");
    if (seen.has(bare)) return;
    seen.add(bare);
    const item = await fetchItem(bare);
    if (!item) fail(`There's no "${bare}" in the registry. See what there is: npx morph-ds list`);
    for (const dep of item.registryDependencies ?? []) await collect(dep);
    items.push(item);
  }
  for (const name of names) await collect(name);

  /* ---------- Files ---------- */
  // A file with a target of its own lands where shadcn's CLI puts it: under src/ if the project has one, at its root after "~/".
  const srcDir = existsSync(join(project.dir, "src")) ? join(project.dir, "src") : project.dir;
  function placeOf(item, file) {
    if (file.target) return file.target.startsWith("~/") ? resolve(project.dir, file.target.slice(2)) : resolve(srcDir, file.target.replace(/^src\//, ""));
    // Otherwise by its kind, keeping its path below the system's own folder: a component (and its guide) in ui, a helper in lib.
    const [folder, systemFolder] = { "registry:ui": [uiDir, "components/ui/"], "registry:lib": [libDir, "lib/"] }[file.type] ?? [];
    if (!folder) fail(`${item.name}: the registry has a ${file.type} file, ${file.path}, which this morph-ds doesn't place, so nothing was written. Is there a newer morph-ds?`);
    return join(folder, file.path.startsWith(systemFolder) ? file.path.slice(systemFolder.length) : basename(file.path));
  }
  // In the system the files import each other as "@/components/ui/…" and "@/lib/…"; here, through the project's aliases.
  const rewrites = [
    ["@/components/ui/", `${aliases.ui}/`],
    ["@/lib/", `${aliases.lib}/`],
  ]
    .filter(([from, to]) => from !== to)
    .map(([from, to]) => [new RegExp(`(?<![\\w@/.-])${from.replaceAll("/", "\\/")}`, "g"), to]);
  const rewrite = (text) => rewrites.reduce((out, [from, to]) => out.replace(from, () => to), text);

  // A JavaScript project takes each file's JavaScript copy, from beside its TypeScript; a file with none holds no TypeScript.
  function formOf(item, file) {
    if (!project.javascript) return file;
    if (file.javascript) return { ...file, ...file.javascript, target: file.target?.replace(/\.tsx$/, ".jsx").replace(/\.ts$/, ".js") };
    if (/\.tsx?$/.test(file.path)) fail(`${item.name}: the registry has no JavaScript copy of ${file.path} for this JavaScript project, so nothing was written.`);
    return file;
  }

  // Every file's place first, so a file that can't be placed leaves the project as it was.
  const placed = [];
  for (const item of items) {
    for (const file of (item.files ?? []).map((f) => formOf(item, f))) {
      const to = placeOf(item, file);
      const inside = relative(project.dir, to);
      if (!inside || inside === ".." || inside.startsWith(`..${sep}`) || isAbsolute(inside)) fail(`${item.name}: ${file.target ?? file.path} would land outside the project, so nothing was written.`);
      placed.push([file, to]);
    }
  }

  /* ---------- The note in AGENTS.md, for AI coding tools: asked once, when the project is set up ---------- */
  // Setting up is the first install of the theme. A note already there is morph-ds's own, kept up to date.
  const settingUp = items.some((i) => i.type === "registry:theme") && !existsSync(join(dirname(stylesheet), "morph-ds.css"));
  const agentsFile = join(cwd, "AGENTS.md");
  const agentsText = isFile(agentsFile) ? readFileSync(agentsFile, "utf8") : null;
  const runner = runners[manager];
  let addNote = false;
  let noteHint = "";
  if (options["--no-agents-md"]) addNote = false;
  else if (options["--agents-md"] || hasAgentsBlock(agentsText)) addNote = true;
  else if (settingUp) {
    // MORPH_DS_ANSWER answers for a script; with no one to ask (an AI agent running this), the output says how to add it.
    const interactive = process.stdin.isTTY && process.stdout.isTTY;
    const claudeToo = claudeFiles.find((c) => isFile(join(cwd, c.path)));
    const question = `AI coding tools read AGENTS.md when they start. Add a short note there telling them to read each component's guide first${claudeToo ? `, and import it from ${claudeToo.path} so Claude Code reads it too` : ""}? (Y/n) `;
    const answer = process.env.MORPH_DS_ANSWER ?? (interactive ? await ask(question) : null);
    if (answer === null) noteHint = `\nAI coding tools read AGENTS.md. For them to read each component's guide first, add morph-ds's note there: ${runner} morph-ds add ${names.join(" ")} --agents-md`;
    else addNote = !/^n/i.test(answer.trim());
  }

  const written = [];
  const kept = [];
  for (const [file, to] of placed) {
    if (existsSync(to) && !options["--overwrite"]) {
      kept.push(to);
      continue;
    }
    mkdirSync(dirname(to), { recursive: true });
    // A component's comment at the top records the code as written here, so the check can see later edits.
    writeFileSync(to, withFingerprint(rewrite(file.content)));
    written.push(show(to));
  }

  /* ---------- The theme: its own stylesheet, imported once ---------- */
  const theme = items.find((i) => i.type === "registry:theme");
  if (theme) {
    const themeFile = join(dirname(stylesheet), "morph-ds.css");
    writeFileSync(themeFile, themeCss(theme));
    const sheet = readFileSync(stylesheet, "utf8");
    const imported = sheet.includes("morph-ds.css");
    if (!imported) {
      // Straight after Tailwind's own import, so the theme's utilities and tokens are Tailwind's; in the file's own line endings.
      const eol = sheet.includes("\r\n") ? "\r\n" : "\n";
      const line = `@import "./morph-ds.css";`;
      writeFileSync(stylesheet, sheet.replace(/@import\s+["']tailwindcss["'][^\n]*(\n|$)/, (match, end) => `${match}${end ? "" : eol}${line}${eol}`));
    }
    written.push(`${show(themeFile)}, the theme${imported ? "" : `, now imported from ${show(stylesheet)}`}`);
  }

  // The note names this project's folder, file kind and command; the rest of AGENTS.md is left as it is.
  if (addNote) {
    const next = withAgentsBlock(agentsText, agentsBlock({ ui: show(uiDir), extension: project.javascript ? "jsx" : "tsx", runner }));
    if (next !== agentsText) {
      writeFileSync(agentsFile, next);
      written.push(`${show(agentsFile)}, ${hasAgentsBlock(agentsText) ? "its morph-ds note updated" : "a note sending AI coding tools to each component's guide"}`);
    }
    // A project with a CLAUDE.md: Claude Code reads that instead of AGENTS.md, so it imports AGENTS.md, or the note is never seen.
    const claude = claudeFiles.map((c) => ({ ...c, file: join(cwd, c.path) })).find((c) => isFile(c.file));
    if (claude) {
      const text = readFileSync(claude.file, "utf8");
      const imported = withAgentsImport(text, claude.line);
      if (imported !== text) {
        writeFileSync(claude.file, imported);
        written.push(`${show(claude.file)}, now importing AGENTS.md, so Claude Code reads the note`);
      }
    }
  }

  /** The theme item as CSS: Tailwind's tokens, then the rest of its rules as they are in the system. */
  function themeCss(item) {
    const block = (name, body, depth) => {
      const pad = "  ".repeat(depth);
      const lines = Object.entries(body).map(([key, value]) => (typeof value === "string" ? `${pad}  ${key}: ${value};` : block(key, value, depth + 1)));
      return `${pad}${name} {\n${lines.join("\n")}\n${pad}}`;
    };
    const rules = [];
    if (item.cssVars?.theme) rules.push(block("@theme inline", Object.fromEntries(Object.entries(item.cssVars.theme).map(([k, v]) => [`--${k}`, v])), 0));
    for (const [selector, body] of Object.entries(item.css ?? {})) rules.push(block(selector, body, 0));
    return `/* The morph-ds theme, written by \`npx morph-ds add\`. Don't edit: adding a component again rewrites it. */\n\n${rules.join("\n\n")}\n`;
  }

  /* ---------- npm packages, at the versions the system is tested with, in the package the files went to ---------- */
  const packages = [...new Set(items.flatMap((i) => i.dependencies ?? []))];
  let installed = "";
  if (packages.length && !options["--skip-install"]) {
    const add = { npm: ["install", "--save-exact"], pnpm: ["add", "--save-exact"], yarn: ["add", "--exact"], bun: ["add", "--exact"] }[manager];
    // On Windows the package managers are scripts, run through the shell as one command line (the words are the registry's package names).
    const result =
      process.platform === "win32"
        ? spawnSync([manager, ...add, ...packages].join(" "), { cwd: project.dir, stdio: "inherit", shell: true })
        : spawnSync(manager, [...add, ...packages], { cwd: project.dir, stdio: "inherit" });
    if (result.status !== 0) fail(`${manager} couldn't install ${packages.join(", ")}.`);
    installed = `\nInstalled with ${manager}: ${packages.join(", ")}`;
  }

  const list = (paths) => paths.map((p) => `  ${p}`).join("\n");
  exit(
    [
      same(project.dir, cwd) ? `Added ${names.join(", ")}:` : `Added ${names.join(", ")} to ${show(project.dir)}, where the ui alias points:`,
      list(written),
      kept.length ? `\nAlready there, kept (--overwrite replaces them):\n${list(kept.map(show))}` : "",
      installed,
      packages.length && options["--skip-install"] ? `\nStill to install: ${packages.join(" ")}` : "",
      noteHint,
      // The components expect MotionRoot around the app: reduced motion, tooltip timing and the stacking Base UI needs.
      ["motion-root.tsx", "motion-root.jsx"].some((file) => existsSync(join(uiDir, file)))
        ? `\nWrap the app in <MotionRoot> once, in the root layout, if it isn't already.`
        : `\nThe components expect <MotionRoot> around the app: npx morph-ds add motion-root, then wrap the root layout in it once.`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
}

/* ---------- The check: the project's own code against the system's rules ---------- */

/**
 * Checks every code file in the project (or the paths given) as product code, by the rules in
 * rules.mjs, against the theme installed here. The system's own files (the ui folder, and its
 * helpers in lib) are left out: they're checked where they're made. Ends the run: problems, one
 * per line with the rule and its fix, and a failing exit code; or a pass.
 */
async function check(paths) {
  const project = projectAt(cwd);
  const { uiDir, libDir } = foldersOf(project);
  const stylesheet = stylesheetOf(project);
  const themeFile = stylesheet && join(dirname(stylesheet), "morph-ds.css");
  if (!themeFile || !isFile(themeFile)) fail(`There's no morph-ds theme here to check against (morph-ds.css, beside the stylesheet that imports Tailwind). Add the system first: npx morph-ds add button`);
  const durations = durationsIn(readFileSync(themeFile, "utf8"));
  // Rule 21 holds product code to the components the project has: those in its ui folder.
  const components = new Set(
    uiDir && existsSync(uiDir)
      ? readdirSync(uiDir)
          .filter((f) => /\.[jt]sx$/.test(f))
          .map((f) => f.replace(/\.[jt]sx$/, ""))
      : [],
  );
  const pkg = readJson(join(project.dir, "package.json")) ?? {};
  const next = Boolean(pkg.dependencies?.next ?? pkg.devDependencies?.next);
  // Rules 17 to 19 and 22 to 24 read the JSX tree with TypeScript's parser: the project's own, if it has one.
  let ts = null;
  try {
    ts = (await import(pathToFileURL(createRequire(join(project.dir, "package.json")).resolve("typescript")).href)).default;
  } catch {}

  const within = (dir, path) => {
    const rel = relative(dir, path);
    return rel === "" || (!rel.startsWith("..") && !isAbsolute(rel));
  };
  const systemFile = (path) =>
    (uiDir && within(uiDir, path)) || (libDir && same(dirname(path), libDir) && systemLibFiles.includes(basename(path).replace(/\.[jt]sx?$/, "")));
  const ignored = new Set(["node_modules", ".git", ".next", "dist", "build", "out", "coverage", ".turbo", ".vercel", ".output"]);
  const files = [];
  const walk = (path) => {
    if (statSync(path).isDirectory()) {
      if (ignored.has(basename(path)) || (uiDir && same(path, uiDir))) return;
      for (const name of readdirSync(path).sort()) walk(join(path, name));
    } else if (/\.[jt]sx?$/.test(path) && !path.endsWith(".d.ts") && !systemFile(path)) files.push(path);
  };
  for (const given of paths.length ? paths : ["."]) {
    const path = resolve(cwd, given);
    if (!existsSync(path)) fail(`There's nothing at ${given}.`);
    walk(path);
  }

  // Each problem points to the guide section that explains it, in this project's own ui folder: the
  // component's guide, or, for the system's own names, any guide's "The system around it".
  const guides = uiDir && existsSync(uiDir) ? readdirSync(uiDir).filter((f) => f.endsWith(".md")).sort() : [];
  const anyGuide = guides.includes("button.md") ? "button.md" : guides[0];
  const linkFor = (problem) => {
    const link = guideOf(problem);
    const file = link && (link.guide ? `${link.guide}.md` : anyGuide);
    if (!file || !guides.includes(file)) return null;
    return { file: show(join(uiDir, file)), section: link.section, heading: guideSections.find((g) => g.id === link.section).title };
  };

  const problems = [];
  const failing = new Set();
  for (const file of files) {
    for (const p of checkSource(readFileSync(file, "utf8"), { file, durations, next, ts, components }).sort((a, b) => a.line - b.line)) {
      problems.push({ file: show(file), line: p.line, rule: p.rule, message: p.message, snippet: p.snippet, guide: linkFor(p) });
      failing.add(file);
    }
    // Rule 14: a Next.js app's root layout wraps the app in <MotionRoot>.
    const rel = relative(project.dir, file).replaceAll("\\", "/");
    const layoutProblem = next && /^(src\/)?app\/layout\.[jt]sx?$/.test(rel) && rootLayoutProblem(readFileSync(file, "utf8"));
    if (layoutProblem) {
      problems.push({ file: show(file), line: null, rule: 14, message: layoutProblem.replace(/^rule 14: /, ""), snippet: "", guide: null });
      failing.add(file);
    }
  }

  const installed = installedIn(uiDir);
  const mismatched = installed.filter((c) => c.mismatched).map(({ file, component, stamp, guideStamp, guide }) => ({ file, component, stamp, guideStamp, guide }));
  const edited = installed.filter((c) => c.edited).map(({ file, component }) => ({ file, component }));

  if (json) {
    console.log(JSON.stringify({ ok: problems.length === 0, checked: files.length, typescript: Boolean(ts), problems, mismatched, edited }, null, 2));
    process.exitCode = problems.length ? 1 : 0;
    throw new Stop();
  }

  const s = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const line = (p) =>
    `${p.file}${p.line ? `:${p.line}` : ""}  rule ${p.rule}: ${p.message}${p.snippet ? ` (${p.snippet})` : ""}${p.guide ? `. See "${p.guide.heading}" in ${p.guide.file}.` : ""}`;
  const notes =
    (ts ? "" : "\nRules 17 to 19 and 22 to 24 read the JSX with TypeScript, which this project doesn't have, so they weren't checked.") +
    (mismatched.length
      ? `\n\nA component and its guide don't match:\n  ${mismatched
          .map(
            (m) =>
              `${m.file} is version ${m.stamp}, but ${m.guide ? `its guide is for ${m.guideStamp ?? "no version"}` : `there's no guide beside it (${m.component}.md)`}. Add it again to bring the two together: npx morph-ds add ${m.component} --overwrite (which also replaces changes made to the component here).`,
          )
          .join("\n  ")}`
      : "") +
    (edited.length
      ? `\n\nChanged since it was added:\n  ${edited
          .map((e) => `${e.file} has been changed here since morph-ds added it. Where it and its guide (${e.component}.md) disagree, the code is what runs; adding it again with --overwrite would replace those changes.`)
          .join("\n  ")}`
      : "");
  if (problems.length) {
    fail(
      `${s(problems.length, "problem")} in ${s(failing.size, "file")}, of ${s(files.length, "file")} checked against the design rules:\n  ${problems.map(line).join("\n  ")}\n\n` +
        `Each names its rule and the fix. The system's own components and helpers aren't checked here.${notes}`,
    );
  }
  exit(`Checked ${s(files.length, "file")} against the design rules: no problems.${notes}`);
}

/* ---------- What morph-ds sees here ---------- */

/**
 * The project as morph-ds reads it, for a person, an agent or the MCP: its language, folders and
 * package manager, the registry in force, the components added (each with its version, and
 * whether it has been changed here since or no longer matches its guide), and whether the note
 * for AI tools is in place. Ends the run.
 */
function info(registryOption) {
  const project = projectAt(cwd);
  const { uiDir, libDir } = foldersOf(project);
  const stylesheet = stylesheetOf(project);
  const themeFile = stylesheet && join(dirname(stylesheet), "morph-ds.css");
  const manager = managerOf(project.dir);
  const source = registryOf({ option: registryOption, components: project.components });
  const agentsFile = join(cwd, "AGENTS.md");
  const claude = claudeFiles.map((c) => join(cwd, c.path)).find(isFile);
  const components = installedIn(uiDir);
  const result = {
    ok: true,
    morphDs: version,
    project: show(project.dir) || ".",
    language: project.javascript ? "javascript" : "typescript",
    ui: uiDir ? show(uiDir) : null,
    lib: libDir ? show(libDir) : null,
    stylesheet: stylesheet ? show(stylesheet) : null,
    theme: themeFile && isFile(themeFile) ? show(themeFile) : null,
    packageManager: manager,
    runner: runners[manager],
    registry: source ? { template: source.template, from: source.from } : null,
    components: components.map(({ component, file, guide, stamp, edited, mismatched }) => ({ name: component, file, guide, stamp, edited, mismatched })),
    agentsNote: hasAgentsBlock(isFile(agentsFile) ? readFileSync(agentsFile, "utf8") : null),
    // Claude Code reads CLAUDE.md instead of AGENTS.md where there is one: null when there's none.
    claudeImportsAgents: claude ? importsAgents(readFileSync(claude, "utf8")) : null,
  };
  if (json) {
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = 0;
    throw new Stop();
  }
  const added = result.components.map((c) => `  ${c.name} ${c.stamp}${c.edited ? ", changed here since it was added" : ""}${c.mismatched ? ", doesn't match its guide" : ""}`);
  exit(
    [
      `morph-ds ${version}, in a ${result.language} project${result.project === "." ? "" : ` at ${result.project}`}, using ${manager}.`,
      `Components go to ${result.ui ?? "(no ui folder)"}, helpers to ${result.lib ?? "(no lib folder)"}.`,
      result.theme ? `The theme is ${result.theme}.` : `No theme yet: the first component added brings it.`,
      `The registry: ${source ? `${source.from === "morph-ds" ? "the one this morph-ds carries" : `${source.template}, from ${source.from}`}` : "none named"}.`,
      added.length ? `Added:\n${added.join("\n")}` : "No components added yet.",
      result.agentsNote ? "AGENTS.md has the note for AI coding tools." : "AGENTS.md has no note for AI coding tools.",
      result.claudeImportsAgents === false ? "CLAUDE.md doesn't import AGENTS.md, so Claude Code won't see the note." : "",
    ]
      .filter(Boolean)
      .join("\n"),
  );
}

/** The ui and lib folders, as add finds them: by the project's paths, or in the workspace package the ui alias names, by that package's own settings. */
function foldersOf(project) {
  const aliases = aliasesOf(project);
  let uiDir = folderOf(project, aliases.ui);
  let libDir = folderOf(project, aliases.lib);
  const home = uiDir ? null : workspacePackage(project, aliases.ui);
  if (home) {
    const uiPackage = isFile(join(home, "components.json")) && ["tsconfig.json", "jsconfig.json"].some((f) => isFile(join(home, f))) ? projectAt(home) : null;
    const packageAliases = uiPackage && aliasesOf(uiPackage);
    uiDir = (uiPackage && folderOf(uiPackage, packageAliases.ui)) ?? home;
    libDir = libDir ?? (uiPackage && folderOf(uiPackage, packageAliases.lib));
  }
  return { uiDir, libDir };
}

/**
 * The components morph-ds added to a ui folder, each with its stamp. Each component and its guide
 * carry the same stamp; a difference means one was replaced without the other. A component whose
 * code no longer matches the fingerprint morph-ds add recorded has been edited here since.
 */
function installedIn(uiDir) {
  if (!uiDir || !existsSync(uiDir)) return [];
  const found = [];
  for (const name of readdirSync(uiDir).filter((f) => /\.[jt]sx$/.test(f)).sort()) {
    const text = readFileSync(join(uiDir, name), "utf8");
    const stamp = headerStamp(text);
    if (!stamp) continue;
    const component = name.replace(/\.[jt]sx$/, "");
    const recorded = installedFingerprint(text);
    const guide = join(uiDir, `${component}.md`);
    const guided = isFile(guide) ? guideStamp(readFileSync(guide, "utf8")) : null;
    found.push({
      file: show(join(uiDir, name)),
      component,
      stamp,
      guideStamp: guided,
      guide: isFile(guide) ? show(guide) : null,
      edited: Boolean(recorded && recorded !== fingerprintOf(text)),
      mismatched: guided !== stamp,
    });
  }
  return found;
}

/** The project's package manager: package.json's packageManager, else the nearest lockfile, here or above in a workspace, whose lockfile sits at its root. */
function managerOf(dir) {
  for (let at = dir; ; at = dirname(at)) {
    const declared = readJson(join(at, "package.json"))?.packageManager?.split("@")[0];
    const locked = [
      ["pnpm", "pnpm-lock.yaml"],
      ["yarn", "yarn.lock"],
      ["bun", "bun.lock"],
      ["bun", "bun.lockb"],
      ["npm", "package-lock.json"],
    ].find(([, lockfile]) => existsSync(join(at, lockfile)))?.[0];
    const found = ["npm", "pnpm", "yarn", "bun"].includes(declared) ? declared : locked;
    if (found || dirname(at) === at) return found ?? "npm";
  }
}
/** How each package manager runs a package's command. */
const runners = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx" };

/* ---------- Reading a project ---------- */

/** The stylesheet that imports Tailwind: components.json's, else where frameworks keep it. */
function stylesheetOf(project) {
  return [project.components?.tailwind?.css, "app/globals.css", "src/app/globals.css", "styles/globals.css", "src/styles/globals.css", "src/index.css", "app/global.css"]
    .filter(Boolean)
    .map((p) => join(project.dir, p))
    .find((p) => existsSync(p) && /@import\s+["']tailwindcss["']/.test(readFileSync(p, "utf8")));
}

/** A project's settings: its components.json, its language, and the paths its imports resolve by (tsconfig's, or jsconfig's in a JavaScript project). */
function projectAt(dir) {
  const components = readJson(join(dir, "components.json"));
  const config = ["tsconfig.json", "jsconfig.json"].map((name) => join(dir, name)).find(isFile);
  if (!config) fail(`There's no tsconfig.json or jsconfig.json in ${show(dir) || "this folder"}. Run this in your project's folder, or point --cwd at it.`);
  // JavaScript when components.json says "tsx": false; when it says nothing, when there's a jsconfig.json and no tsconfig.json.
  const javascript = typeof components?.tsx === "boolean" ? !components.tsx : basename(config) === "jsconfig.json";
  let options = compilerOptionsOf(config);
  // A solution-style tsconfig (Vite's) leaves its paths to the configs it references.
  if (!options.paths) {
    for (const reference of readJson(config)?.references ?? []) {
      const at = resolve(dir, reference.path);
      const referenced = compilerOptionsOf(isFile(at) ? at : join(at, "tsconfig.json"));
      if (referenced.paths) {
        options = referenced;
        break;
      }
    }
  }
  // Paths are relative to baseUrl, or without one to the file that names them.
  return { dir, components, javascript, paths: options.paths ?? {}, pathsBase: options.baseUrl ?? options.pathsFrom };
}

/** The compiler options a tsconfig puts in force: its own over those it extends, with baseUrl, and the folder its paths are written in, resolved. */
function compilerOptionsOf(file, seen = new Set()) {
  if (seen.has(file)) return {};
  seen.add(file);
  const config = readJson(file);
  if (!config) return {};
  const here = dirname(file);
  let options = {};
  for (const parent of [config.extends ?? []].flat()) {
    const found = extended(parent, here);
    if (found) options = { ...options, ...compilerOptionsOf(found, seen) };
  }
  const own = config.compilerOptions ?? {};
  if (own.baseUrl !== undefined) options.baseUrl = resolve(here, own.baseUrl);
  if (own.paths) options = { ...options, paths: own.paths, pathsFrom: here };
  return options;
}

/** The file an "extends" names: a path, or a file of a package in node_modules, with or without ".json". */
function extended(spec, from) {
  const tries = (path) => [path, `${path}.json`, join(path, "tsconfig.json")];
  if (spec.startsWith(".") || isAbsolute(spec)) return tries(resolve(from, spec)).find(isFile) ?? null;
  for (let at = from; ; at = dirname(at)) {
    const found = tries(join(at, "node_modules", spec)).find(isFile);
    if (found) return found;
    if (dirname(at) === at) return null;
  }
}

/** The project's ui and lib aliases: components.json's, filled in as shadcn's CLI does; without them, the system's folders under the project's root alias. */
function aliasesOf(project) {
  const named = project.components?.aliases ?? {};
  // "@" when tsconfig maps "@/*", else its one "<prefix>/*" path, such as T3's "~/*".
  const roots = Object.keys(project.paths).filter((key) => /^[^*]+\/\*$/.test(key));
  const root = roots.includes("@/*") ? "@" : roots.length === 1 ? roots[0].slice(0, -2) : null;
  const ui = named.ui ?? (named.components ? `${named.components}/ui` : root && `${root}/components/ui`);
  const lib = named.lib ?? (named.utils ? named.utils.replace(/\/[^/]+$/, "") : root && `${root}/lib`);
  if (!ui || !lib) {
    fail(
      `The components import each other through a path alias, and this project has none to use. Add one to tsconfig.json (jsconfig.json in a JavaScript project):\n` +
        `  "compilerOptions": { "paths": { "@/*": ["./*"] } }   (or ["./src/*"] with a src folder)\n` +
        `or name the folders in components.json: "aliases": { "ui": "@/components/ui", "lib": "@/lib" }`,
    );
  }
  return { ui: ui.replace(/\/+$/, ""), lib: lib.replace(/\/+$/, "") };
}

/**
 * The folder an alias such as "~/components/ui" stands for: where TypeScript looks for a file
 * in it ("~/components/ui/button"), by tsconfig's paths, the longest matching prefix winning. So
 * the files land where the imports written to them resolve.
 */
function folderOf(project, alias) {
  const probe = `${alias}/_`;
  let best = null;
  for (const [key, targets] of Object.entries(project.paths)) {
    const star = key.indexOf("*");
    // A path with no "*" names one module, never a folder of them.
    if (star === -1) continue;
    const [before, after] = [key.slice(0, star), key.slice(star + 1)];
    if (!probe.startsWith(before) || !probe.endsWith(after) || probe.length < before.length + after.length) continue;
    if (best && before.length <= best.before.length) continue;
    const target = [targets].flat()[0];
    if (typeof target === "string") best = { before, target: target.replace("*", probe.slice(before.length, probe.length - after.length)) };
  }
  return best && project.pathsBase ? dirname(resolve(project.pathsBase, best.target)) : null;
}

/** The workspace package an alias such as "@workspace/ui/components" starts with, where node_modules links it; never an installed one. */
function workspacePackage(project, alias) {
  const name = alias
    .split("/")
    .slice(0, alias.startsWith("@") ? 2 : 1)
    .join("/");
  for (let at = project.dir; ; at = dirname(at)) {
    const linked = join(at, "node_modules", name);
    if (existsSync(join(linked, "package.json"))) {
      const real = realpathSync(linked);
      return real.split(/[\\/]/).includes("node_modules") ? null : real;
    }
    if (dirname(at) === at) return null;
  }
}

/** The folder of the package a path belongs to: the nearest with a package.json. */
function packageRoot(path) {
  for (let at = path; ; at = dirname(at)) if (existsSync(join(at, "package.json")) || dirname(at) === at) return at;
}

/** tsconfig and components.json may hold comments and trailing commas; strings ("@/*") are left alone. */
function withoutComments(text) {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      const start = i;
      for (i++; i < text.length && text[i] !== '"'; i++) if (text[i] === "\\") i++;
      out += text.slice(start, i + 1);
    } else if (c === "/" && text[i + 1] === "/") {
      while (i < text.length && text[i] !== "\n") i++;
      out += "\n";
    } else if (c === "/" && text[i + 1] === "*") {
      i = text.indexOf("*/", i + 2) + 1;
      if (i === 0) break;
    } else out += c;
  }
  return out.replace(/,(\s*[}\]])/g, "$1");
}
function readJson(path) {
  if (!isFile(path)) return null;
  const text = readFileSync(path, "utf8");
  try {
    return JSON.parse(text);
  } catch {
    try {
      return JSON.parse(withoutComments(text));
    } catch {
      return null;
    }
  }
}
function isFile(path) {
  return existsSync(path) && statSync(path).isFile();
}
/** One question at the terminal; the answer as typed. */
async function ask(question) {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return await terminal.question(question);
  } finally {
    terminal.close();
  }
}
/** Two paths to one folder (path.relative ignores case where Windows does). */
function same(a, b) {
  return relative(a, b) === "";
}

try {
  await main();
} catch (error) {
  if (!(error instanceof Stop)) throw error;
}

function show(path) {
  return relative(cwd, path).replaceAll("\\", "/");
}
function exit(text) {
  console.log(text);
  process.exitCode = 0;
  throw new Stop();
}
function fail(text) {
  // With --json, what stops a command is JSON too, so a tool reading the output always can.
  if (json) console.log(JSON.stringify({ ok: false, error: text }, null, 2));
  else console.error(text);
  process.exitCode = 1;
  throw new Stop();
}
