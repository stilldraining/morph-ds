// Installs every component from this registry into blank projects, as someone using the
// system would, and proves each install works. The system's own command, morph-ds (cli/),
// goes into each kind of project it serves: a plain one with no components.json, a T3 app
// ("~/" aliases, a src folder), a Vite-style app with folders of its own (its paths in a
// referenced tsconfig's base), a monorepo, run in the app, whose components go to the ui
// package, and a JavaScript project. The pinned shadcn CLI goes into a plain one: the
// registry still works with it.
//
// Each install is proven the same way: every file lands in the project's own folder for its
// kind (a component's guide beside it), as it is here but for its imports of the system's
// other files, which go through the project's aliases; its npm packages land in the package
// the files went to; the project type-checks; and the CSS Tailwind builds from the installed
// theme has every token class the components use and every variable those classes read. A
// JavaScript project gets the registry's JavaScript copies, and has no types to check, so
// instead TypeScript finds nothing in them it allows only in TypeScript, every module links
// and runs in Node, and the Button renders. Then morph-ds's edges: wrong input, and projects
// it can't serve, fail clearly.
//
// Run `npm run registry:build` first; it reads public/r, and fails here if a JavaScript copy
// is missing or out of date. Before moving the pin to a new shadcn release, try that release
// here: npm run registry:test -- --cli 4.22.0
// --keep leaves the test projects in place to look at.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve } from "node:path";

import { compile } from "@tailwindcss/node";
import { Scanner } from "@tailwindcss/oxide";
import ts from "typescript";

import { namespace, shadcnVersion } from "../lib/install.ts";
import { isTokenClass, resolves, token } from "./lib/classes.mjs";
import { javascriptCopy } from "./lib/javascript.mjs";
import { agentsBlock, start as noteStart, withAgentsBlock } from "../cli/agents-md.mjs";
import { systemLibFiles } from "../cli/rules.mjs";
import { fingerprintOf, guideStamp, headerStamp } from "../cli/stamp.mjs";

const base = join(import.meta.dirname, "..");
const arg = (name) => process.argv[process.argv.indexOf(name) + 1];
const version = process.argv.includes("--cli") ? arg("--cli") : shadcnVersion;
const keep = process.argv.includes("--keep");
const started = performance.now();
const seconds = (from) => `${((performance.now() - from) / 1000).toFixed(0)}s`;
const read = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const cli = join(base, "cli/morph-ds.mjs");

const registry = JSON.parse(readFileSync(join(base, "registry.json"), "utf8"));
if (!existsSync(join(base, "public/r/registry.json"))) {
  console.error("No built registry in public/r. Run: npm run registry:build");
  process.exit(1);
}
/** The registry as a host serves it, item by item: with each file's content, and its JavaScript copy. */
const built = Object.fromEntries(registry.items.map((item) => [item.name, JSON.parse(readFileSync(join(base, "public/r", `${item.name}.json`), "utf8"))]));
// Every JavaScript copy is there and fresh: what the converter makes of the TypeScript beside it now.
const staleCopies = Object.values(built).flatMap((item) =>
  (item.files ?? []).filter((file) => JSON.stringify(javascriptCopy(file)) !== JSON.stringify(file.javascript ?? null)).map((file) => `${item.name}: ${file.path}`),
);
if (staleCopies.length) {
  console.error(`The registry's JavaScript copies are missing or out of date for ${staleCopies.join(", ")}. Run: npm run registry:build`);
  process.exit(1);
}

/* ---------- The registry, served locally as a host would ---------- */
const server = createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const json = (item) => res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(item));
  // Broken registries, for morph-ds's edges: one that answers with a web page, one whose item
  // would write a file outside the project (after one that's fine), one with a kind of file
  // morph-ds doesn't place, and one with no JavaScript copies.
  if (pathname.startsWith("/not-json/")) return res.writeHead(200, { "content-type": "text/html" }).end("<!doctype html><title>Sign in</title>");
  if (pathname.startsWith("/escape/")) {
    const files = [
      { path: "lib/fine.ts", type: "registry:lib", content: "export {};\n" },
      { path: "lib/escape.ts", type: "registry:lib", target: "../escaped.ts", content: "export {};\n" },
    ];
    return json({ name: "escape", type: "registry:lib", files });
  }
  if (pathname.startsWith("/hook/")) return json({ name: "hook", type: "registry:hook", files: [{ path: "hooks/use-hook.ts", type: "registry:hook", content: "export {};\n" }] });
  if (pathname.startsWith("/no-js/")) {
    return json({ name: "plain", type: "registry:ui", files: [{ path: "components/ui/plain.tsx", type: "registry:ui", content: "export const Plain = (): null => null;\n" }] });
  }
  const path = join(base, "public", pathname);
  if (existsSync(path) && !path.endsWith("public")) res.writeHead(200, { "content-type": "application/json" }).end(readFileSync(path));
  else res.writeHead(404).end();
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const host = `http://127.0.0.1:${server.address().port}`;
const registryUrl = `${host}/r/{name}.json`;

const projects = [];
let finishing = false;
function finish(code) {
  if (finishing) return;
  finishing = true;
  server.close();
  for (const project of projects) {
    if (keep) {
      console.log(`A test project is kept at ${project}`);
      continue;
    }
    // Windows holds a folder for a moment after the process using it ends.
    try {
      rmSync(project, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    } catch (error) {
      console.error(`Couldn't remove the test project ${project}: ${error.code ?? error.message}`);
      code = 1;
    }
  }
  process.exit(code);
}
// A crash in the test itself still clears its projects out of the temp folder.
process.on("uncaughtException", (error) => {
  console.error(error);
  finish(1);
});

/* ---------- Blank projects: React, TypeScript and Tailwind, nothing of ours ---------- */
/** A project folder from its files: text as it is, anything else as JSON. */
function project(name, files) {
  const dir = mkdtempSync(join(tmpdir(), `${name}-`));
  projects.push(dir);
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), typeof content === "string" ? content : JSON.stringify(content, null, 2) + "\n");
  }
  return dir;
}
const ours = JSON.parse(readFileSync(join(base, "package.json"), "utf8"));
const pick = (deps, names) => Object.fromEntries(names.map((n) => [n, deps[n]]));
const react = pick(ours.dependencies, ["react", "react-dom"]);
const tooling = pick(ours.devDependencies, ["typescript", "@types/react", "@types/react-dom", "tailwindcss"]);
const packageJson = (name) => ({ name, private: true, dependencies: react, devDependencies: tooling });
const compilerOptions = { target: "ES2022", jsx: "preserve", module: "esnext", moduleResolution: "bundler", strict: true, skipLibCheck: true, noEmit: true };
const sheet = '@import "tailwindcss";\n';
/** components.json as shadcn's init writes it, with the system's registry named. */
const componentsJson = (css, aliases) => ({
  $schema: "https://ui.shadcn.com/schema.json",
  style: "new-york",
  rsc: true,
  tsx: true,
  tailwind: { config: "", css, baseColor: "neutral", cssVariables: true, prefix: "" },
  aliases,
  registries: { [namespace]: registryUrl },
});
const aliasesUnder = (root) => ({ components: `${root}/components`, utils: `${root}/lib/utils`, ui: `${root}/components/ui`, lib: `${root}/lib`, hooks: `${root}/hooks` });

/** A plain app: "@/*" at its root, its stylesheet in app/. */
const plain = (name, withComponentsJson) => ({
  "package.json": packageJson(name),
  "tsconfig.json": { compilerOptions: { ...compilerOptions, paths: { "@/*": ["./*"] } }, include: ["**/*.ts", "**/*.tsx"] },
  ...(withComponentsJson && { "components.json": componentsJson("app/globals.css", { ...aliasesUnder("@"), utils: "@/lib/cn" }) }),
  "app/globals.css": sheet,
});
const plainLayout = { ui: "components/ui", lib: "lib", aliases: { ui: "@/components/ui", lib: "@/lib" }, stylesheet: "app/globals.css", tsconfigs: ["tsconfig.json"], packageJson: "package.json" };

const items = registry.items.filter((i) => i.type === "registry:ui").map((i) => i.name);
const setups = [
  {
    name: "registry-test-shadcn",
    label: `shadcn@${version}, in a plain project`,
    files: plain("registry-test-shadcn", true),
    add: ["npx", ["--yes", `shadcn@${version}`, "add", ...items.map((i) => `${namespace}/${i}`), "--yes", "--overwrite"]],
    // shadcn's CLI drops the comments above a code file's first line of code, and saves packages as ranges.
    expect: { ...plainLayout, stripsLeadingComments: true, ranges: true },
  },
  {
    name: "registry-test-plain",
    label: "morph-ds, in a plain project with no components.json",
    files: plain("registry-test-plain", false),
    flags: ["--agents-md"],
    expect: { ...plainLayout, agentsMd: { file: "AGENTS.md", ui: "components/ui", extension: "tsx" } },
  },
  {
    name: "registry-test-t3",
    label: 'morph-ds, in a T3 app ("~/" aliases, a src folder)',
    files: {
      "package.json": packageJson("registry-test-t3"),
      "tsconfig.json": { compilerOptions: { ...compilerOptions, paths: { "~/*": ["./src/*"] } }, include: ["src"] },
      "components.json": componentsJson("src/styles/globals.css", aliasesUnder("~")),
      "src/styles/globals.css": sheet,
      // Its own AGENTS.md: morph-ds's note goes after the project's text, which stays as it is.
      "AGENTS.md": "# Acme\n\nHow we work here.\n",
    },
    flags: ["--agents-md"],
    expect: {
      ui: "src/components/ui",
      lib: "src/lib",
      aliases: { ui: "~/components/ui", lib: "~/lib" },
      stylesheet: "src/styles/globals.css",
      tsconfigs: ["tsconfig.json"],
      packageJson: "package.json",
      agentsMd: { file: "AGENTS.md", ui: "src/components/ui", extension: "tsx", own: "# Acme\n\nHow we work here.\n" },
    },
  },
  {
    name: "registry-test-folders",
    label: "morph-ds, in a Vite-style app with folders of its own (its paths in a referenced tsconfig's base)",
    files: {
      "package.json": packageJson("registry-test-folders"),
      "tsconfig.json": { files: [], references: [{ path: "./tsconfig.app.json" }] },
      "tsconfig.app.json": { extends: "./config/tsconfig.base.json", include: ["src"] },
      // No baseUrl: TypeScript reads these paths from the folder of the file that names them.
      "config/tsconfig.base.json": { compilerOptions: { ...compilerOptions, paths: { "@/*": ["../src/*"] } } },
      "components.json": componentsJson("src/index.css", { components: "@/app", utils: "@/support/utils", ui: "@/app/kit", lib: "@/support", hooks: "@/hooks" }),
      "src/index.css": sheet,
    },
    // No --agents-md, and no one to answer: no AGENTS.md.
    expect: { ui: "src/app/kit", lib: "src/support", aliases: { ui: "@/app/kit", lib: "@/support" }, stylesheet: "src/index.css", tsconfigs: ["tsconfig.app.json"], packageJson: "package.json" },
  },
  {
    name: "registry-test-monorepo",
    label: "morph-ds, in a monorepo, run in the app: the components go to the ui package",
    files: {
      "package.json": { name: "registry-test-monorepo", private: true, workspaces: ["apps/*", "packages/*"], devDependencies: tooling },
      "packages/ui/package.json": {
        name: "@workspace/ui",
        version: "0.0.0",
        private: true,
        exports: { "./globals.css": "./src/styles/globals.css", "./lib/*": "./src/lib/*.ts", "./components/*": "./src/components/*.tsx" },
        dependencies: react,
      },
      "packages/ui/tsconfig.json": { compilerOptions: { ...compilerOptions, paths: { "@workspace/ui/*": ["./src/*"] } }, include: ["src"] },
      // As shadcn's monorepo template names them: the components straight in src/components.
      "packages/ui/components.json": componentsJson("src/styles/globals.css", { ...aliasesUnder("@workspace/ui"), ui: "@workspace/ui/components" }),
      "packages/ui/src/styles/globals.css": sheet,
      "apps/web/package.json": { name: "web", private: true, dependencies: { ...react, "@workspace/ui": "*" } },
      // The app reaches the ui package as a workspace package, through node_modules, not through a path.
      "apps/web/tsconfig.json": { compilerOptions: { ...compilerOptions, paths: { "@/*": ["./*"] } }, include: ["**/*.ts", "**/*.tsx"] },
      "apps/web/components.json": componentsJson("../../packages/ui/src/styles/globals.css", { ...aliasesUnder("@"), utils: "@workspace/ui/lib/utils", ui: "@workspace/ui/components" }),
      "apps/web/app/page.tsx": 'import { Button } from "@workspace/ui/components/button";\n\nexport default function Page() {\n  return <Button>Download</Button>;\n}\n',
    },
    runIn: "apps/web",
    // The note goes where morph-ds runs, the app an agent works in, and names the ui package's folder from there.
    flags: ["--agents-md"],
    expect: {
      agentsMd: { file: "apps/web/AGENTS.md", ui: "../../packages/ui/src/components", extension: "tsx", notIn: ["AGENTS.md", "packages/ui/AGENTS.md"] },
      ui: "packages/ui/src/components",
      lib: "packages/ui/src/lib",
      aliases: { ui: "@workspace/ui/components", lib: "@workspace/ui/lib" },
      stylesheet: "packages/ui/src/styles/globals.css",
      tsconfigs: ["packages/ui/tsconfig.json", "apps/web/tsconfig.json"],
      packageJson: "packages/ui/package.json",
      notIn: "apps/web/package.json",
    },
  },
  {
    name: "registry-test-javascript",
    label: 'morph-ds, in a JavaScript project ("tsx": false, a jsconfig.json, no TypeScript)',
    files: {
      "package.json": { name: "registry-test-javascript", private: true, dependencies: react, devDependencies: pick(ours.devDependencies, ["tailwindcss"]) },
      "jsconfig.json": { compilerOptions: { paths: { "@/*": ["./*"] } } },
      "components.json": { ...componentsJson("app/globals.css", { ...aliasesUnder("@"), utils: "@/lib/cn" }), tsx: false },
      "app/globals.css": sheet,
    },
    flags: ["--agents-md"],
    expect: { ...plainLayout, tsconfigs: [], javascript: true, agentsMd: { file: "AGENTS.md", ui: "components/ui", extension: "jsx" } },
  },
];

/** Runs one command line in a folder without blocking, so the registry server keeps answering; rejects, with its output, if it fails. */
async function run(where, command, args, label) {
  const from = performance.now();
  // One command line through the shell (npm and npx are scripts on Windows); the words are ours.
  // Nothing to type into: a question fails the test with the question shown, instead of waiting forever.
  const child = spawn([command, ...args].join(" "), { cwd: where, shell: true, stdio: ["ignore", "pipe", "pipe"], timeout: 300_000 });
  let output = "";
  child.stdout.on("data", (d) => (output += d));
  child.stderr.on("data", (d) => (output += d));
  const status = await new Promise((resolve) => child.on("close", resolve));
  console.log(`  ${label} (${seconds(from)})`);
  if (status !== 0) throw new Error(`${label} failed:\n${output.trim().split("\n").slice(-30).join("\n")}`);
}

/** Type-checks one tsconfig with the project's own TypeScript: its errors, or nothing. */
function typecheck(dir, tsconfig) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [join(dir, "node_modules/typescript/bin/tsc"), "-p", tsconfig], { cwd: dir, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    child.stdout.on("data", (d) => (output += d));
    child.stderr.on("data", (d) => (output += d));
    child.on("close", (status) => resolve(status === 0 ? null : output.trim() || `tsc exited ${status}`));
  });
}

/**
 * A JavaScript project has no types to check, so instead: TypeScript, reading each installed
 * file and each guide example as JavaScript, finds nothing it allows only in TypeScript; then
 * every module, compiled for Node by TypeScript with its imports pointed at the installed
 * files, links and runs, and the Button renders to HTML. Babel made the files, so these
 * checks come from other tools. Returns what's wrong.
 */
async function proveJavaScript(dir, expect) {
  const at = (path) => join(dir, path);
  const show = (path) => relative(dir, path).replaceAll("\\", "/");
  const failures = [];
  const transpile = (text, fileName) =>
    ts.transpileModule(text, { fileName, reportDiagnostics: true, compilerOptions: { allowJs: true, jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
  const typescriptIn = (result, where) => result.diagnostics.map((d) => `${where}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`);

  const folders = [expect.ui, expect.lib].map(at);
  const listed = (pattern) => folders.flatMap((folder) => readdirSync(folder, { recursive: true }).filter((f) => pattern.test(f)).map((f) => join(folder, f)));
  const typescriptFiles = listed(/\.tsx?$/);
  if (typescriptFiles.length) failures.push(`TypeScript files landed in a JavaScript project: ${typescriptFiles.map(show).join(", ")}`);
  for (const guide of listed(/\.md$/)) {
    for (const [, lang, example] of read(guide).matchAll(/```(\w+)\n([\s\S]*?)```/g)) {
      if (/^tsx?$/.test(lang)) failures.push(`${show(guide)} has a ${lang} example`);
      if (/^jsx?$/.test(lang)) failures.push(...typescriptIn(transpile(example, `example.${lang}`), `${show(guide)}, an example`));
    }
  }

  // Each module compiled into a folder inside the project, so its packages resolve from there.
  const files = listed(/\.jsx?$/);
  const mirror = at(".morph-check");
  const mirrorOf = (file) => join(mirror, relative(dir, file)).replace(/\.jsx?$/, ".mjs");
  const linkTo = (from, to) => {
    const path = relative(dirname(from), to).replaceAll("\\", "/");
    return path.startsWith(".") ? path : `./${path}`;
  };
  const aliased = [
    [`${expect.aliases.ui}/`, at(expect.ui)],
    [`${expect.aliases.lib}/`, at(expect.lib)],
  ];
  for (const file of files) {
    const result = transpile(read(file), file);
    failures.push(...typescriptIn(result, show(file)));
    const output = result.outputText.replace(/(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(["'])([^"']+)\2/g, (whole, lead, quote, spec) => {
      const alias = aliased.find(([prefix]) => spec.startsWith(prefix));
      const target = alias ? join(alias[1], spec.slice(alias[0].length)) : spec.startsWith(".") ? resolve(dirname(file), spec) : null;
      // A package: Node finds it in the project's node_modules.
      if (!target) return whole;
      const found = [".jsx", ".js"].map((ext) => target + ext).find((path) => existsSync(path));
      if (!found) {
        failures.push(`${show(file)} imports ${spec}, which isn't there`);
        return whole;
      }
      return `${lead}${quote}${linkTo(mirrorOf(file), mirrorOf(found))}${quote}`;
    });
    mkdirSync(dirname(mirrorOf(file)), { recursive: true });
    writeFileSync(mirrorOf(file), output);
  }

  // Every module at once, so a missing export fails the linking, then the Button, rendered on the server.
  const button = files.findIndex((file) => basename(file) === "button.jsx");
  if (button < 0) return [...failures, "there's no button.jsx to render"];
  mkdirSync(mirror, { recursive: true });
  const runner = [
    'import { createElement } from "react";',
    'import { renderToString } from "react-dom/server";',
    ...files.map((file, i) => `import * as module${i} from ${JSON.stringify(linkTo(join(mirror, "run.mjs"), mirrorOf(file)))};`),
    `const html = renderToString(createElement(module${button}.Button, null, "Download"));`,
    'if (!html.includes("<button") || !html.includes("Download")) throw new Error(`the Button rendered ${html.slice(0, 160)}`);',
  ].join("\n");
  writeFileSync(join(mirror, "run.mjs"), runner);
  const ran = await new Promise((done) => {
    const child = spawn(process.execPath, [join(mirror, "run.mjs")], { cwd: dir, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    child.stdout.on("data", (d) => (output += d));
    child.stderr.on("data", (d) => (output += d));
    child.on("close", (status) => done({ status, output }));
  });
  if (ran.status !== 0) failures.push(`the JavaScript doesn't run in Node:\n    ${ran.output.trim().split("\n").slice(0, 12).join("\n    ")}`);
  return failures;
}

/* ---------- What a working install looks like, whichever route made it ---------- */
async function prove({ dir, expect }) {
  const at = (path) => join(dir, path);
  const failures = [];

  // 1. Every file lands in the project's folder for its kind, as it is here (in a JavaScript
  // project, as its JavaScript copy in the registry), but for its imports of the system's other
  // files, which go through the project's aliases.
  const code = /\.tsx?$/;
  const leadingComments = /^(?:\s*\/\/[^\n]*\n|\s*\/\*[\s\S]*?\*\/)*\s*/;
  const throughAliases = (text) => text.replaceAll("@/components/ui/", `${expect.aliases.ui}/`).replaceAll("@/lib/", `${expect.aliases.lib}/`);
  const fingerprinted = /^(\/\/ morph-ds [\w-]+ [0-9a-f]{8}) \(as installed: ([0-9a-f]{8})\)/;
  const asInstalled = (path, text) => (expect.stripsLeadingComments && code.test(path) ? text.replace(leadingComments, "") : text);
  let shipped = 0;
  for (const item of registry.items) {
    for (const file of item.files ?? []) {
      shipped++;
      const [folder, system] = { "registry:ui": [expect.ui, "components/ui/"], "registry:lib": [expect.lib, "lib/"] }[file.type] ?? [];
      if (!folder || file.target) {
        failures.push(`${item.name}: ${file.path} is a ${file.type}${file.target ? ` with the target ${file.target}` : ""}, which this test doesn't place; teach it`);
        continue;
      }
      const copy = expect.javascript && built[item.name].files.find((f) => f.path === file.path)?.javascript;
      const placed = (path) => `${folder}/${path.startsWith(system) ? path.slice(system.length) : basename(path)}`;
      const where = placed(copy?.path ?? file.path);
      const shippedText = copy ? copy.content.replace(/\r\n/g, "\n") : read(join(base, file.path));
      if (!existsSync(at(where))) failures.push(`${item.name}: ${where} wasn't installed`);
      else {
        // morph-ds records, in a component's comment at the top, the fingerprint of the file as it wrote it: there, and right.
        const installed = read(at(where));
        const recorded = fingerprinted.exec(installed);
        if (!expect.stripsLeadingComments && /^\/\/ morph-ds /.test(shippedText) && recorded?.[2] !== fingerprintOf(installed)) failures.push(`${item.name}: ${where} doesn't record its fingerprint as written`);
        if (asInstalled(where, installed.replace(fingerprinted, "$1")) !== asInstalled(where, throughAliases(shippedText))) failures.push(`${item.name}: ${where} was installed changed`);
      }
      if (copy && copy.path !== file.path && existsSync(at(placed(file.path)))) failures.push(`${item.name}: the TypeScript ${placed(file.path)} landed too`);
    }
  }

  // 2. The npm packages land in the package the files went to, at exactly the versions tested
  // here (shadcn's CLI saves ranges from them), and nowhere else.
  const wanted = [...new Set(registry.items.flatMap((i) => i.dependencies ?? []))].map((spec) => spec.match(/^(@?[^@]+)@(.+)$/).slice(1));
  const saved = JSON.parse(read(at(expect.packageJson)));
  const has = (pkg, name) => pkg.dependencies?.[name] ?? pkg.devDependencies?.[name];
  for (const [name, exact] of wanted) {
    if (!has(saved, name)) failures.push(`${expect.packageJson} doesn't have ${name}`);
    else if (!expect.ranges && has(saved, name) !== exact) failures.push(`${expect.packageJson} has ${name} at "${has(saved, name)}", not exactly ${exact}`);
  }
  if (expect.notIn) {
    const other = JSON.parse(read(at(expect.notIn)));
    const strays = wanted.filter(([name]) => has(other, name)).map(([name]) => name);
    if (strays.length) failures.push(`${expect.notIn} got ${strays.join(", ")}, which belong to ${expect.packageJson}`);
  }

  // 3. It type-checks; a JavaScript project, with no types to check, is proven to be JavaScript that runs.
  for (const tsconfig of expect.tsconfigs) {
    const errors = await typecheck(dir, tsconfig);
    if (errors) failures.push(`type errors (${tsconfig}):\n    ${errors.split("\n").slice(0, 20).join("\n    ")}`);
  }
  if (expect.javascript) failures.push(...(await proveJavaScript(dir, expect)));

  // 4. The theme works: Tailwind builds every token class, and its variables exist.
  const folders = [expect.ui, expect.lib].map(at);
  const candidates = new Scanner({ sources: folders.map((folder) => ({ base: folder, pattern: "**/*", negated: false })) }).scan();
  const globals = read(at(expect.stylesheet));
  // The stylesheet as Tailwind sees it, its imports followed (morph-ds puts the theme in its own file).
  let stylesheet = globals;
  const compiler = await compile(globals, {
    base: dirname(at(expect.stylesheet)),
    onDependency: (path) => {
      if (/\.css$/.test(path) && !path.includes("node_modules")) stylesheet += "\n" + read(path);
    },
  });
  const css = compiler.build(candidates);

  let classes = 0;
  const missingClasses = new Set();
  for (const folder of folders) {
    for (const file of readdirSync(folder, { recursive: true }).filter((f) => /\.[jt]sx?$/.test(f))) {
      for (const [cls] of read(join(folder, file)).matchAll(token)) {
        if (!isTokenClass.test(cls)) continue;
        classes++;
        if (!resolves(css, cls)) missingClasses.add(cls);
      }
    }
  }
  if (missingClasses.size) failures.push(`token classes missing from the built CSS: ${[...missingClasses].join(", ")}`);

  // The theme's base styles (body { position: relative }, which Base UI's overlays need) land in the project's CSS.
  const themeItem = registry.items.find((i) => i.name === "theme");
  for (const [prop, value] of Object.entries(themeItem.css?.["@layer base"]?.body ?? {})) {
    if (!new RegExp(`body\\s*\\{[^}]*${prop}:\\s*${value}`).test(stylesheet)) failures.push(`the theme's body { ${prop}: ${value} } didn't land in the project's CSS`);
  }

  // A variable the CSS reads but nothing defines draws nothing, with no error.
  const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  const undefinedVars = [...new Set([...css.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]))].filter((v) => !defined.has(v) && !v.startsWith("--tw-"));
  if (undefinedVars.length) failures.push(`variables the CSS reads but the theme doesn't define: ${undefinedVars.join(", ")}`);

  // 5. The note in AGENTS.md that sends AI coding tools to the guides: after the project's own
  // text, exactly as morph-ds writes it for this project (its folder, its kind of file); or, not
  // asked for, no AGENTS.md at all.
  const note = expect.agentsMd;
  if (!note && existsSync(at("AGENTS.md"))) failures.push("an AGENTS.md was written, though no one asked for the note");
  if (note) {
    const want = withAgentsBlock(note.own ?? null, agentsBlock({ ui: note.ui, extension: note.extension, runner: "npx" }));
    if (!existsSync(at(note.file))) failures.push(`${note.file} wasn't written`);
    else if (read(at(note.file)) !== want) failures.push(`${note.file} isn't ${note.own ? "the project's own text, then " : ""}morph-ds's note for this project:\n${read(at(note.file))}`);
    for (const other of note.notIn ?? []) if (existsSync(at(other))) failures.push(`an AGENTS.md landed in ${other} too`);
  }

  return { failures, shipped, classes };
}

console.log(`Installing every component into ${setups.length} blank projects, side by side:`);
const installs = await Promise.allSettled(
  setups.map(async (setup) => {
    setup.dir = project(setup.name, setup.files);
    await run(setup.dir, "npm", ["install", "--no-audit", "--no-fund", "--prefer-offline", "--loglevel=error"], `${setup.label}: the project's own packages`);
    const [command, args] = setup.add ?? ["node", [JSON.stringify(cli), "add", ...items, "--registry", registryUrl, ...(setup.flags ?? [])]];
    await run(join(setup.dir, setup.runIn ?? ""), command, args, `${setup.label}: ${items.length} components, with what they need`);
  }),
);
// Only once every install has stopped: a failure is reported, and the projects cleared, with nothing still running in them.
const stopped = installs.filter((i) => i.status === "rejected");
if (stopped.length) {
  for (const { reason } of stopped) console.error(`\n${reason?.message ?? reason}`);
  finish(1);
}
// A proof that crashes is that install's failure, not the test's.
const results = await Promise.all(
  setups.map(async (setup) => [setup, await prove(setup).catch((error) => ({ failures: [`proving it crashed: ${error.stack ?? error}`], shipped: 0, classes: 0 }))]),
);

/* ---------- morph-ds check, in every project morph-ds set up ---------- */
// Fresh, it passes: the system's own files (the ui folder, its helpers in lib) aren't the project's
// code, so only the project's own files are checked. Then a file of product code that breaks nine
// rules fails it, each problem named by its rule and line; rules 19, 22, 23 and 24 read the JSX
// with the project's TypeScript, so a project without TypeScript is told they weren't checked.
// Rule 21 holds it to the components the project has: a raw text input, where Input is
// installed, but not a checkbox.
const planted = `import { Button } from "@/components/ui/button";
import { Table, TableBody } from "@/components/ui/table";

export function Planted({ router }) {
  return (
    <div className="bg-zinc-900 text-sm p-7">
      <Table>
        <TableBody />
      </Table>
      <input type="email" aria-label="Email" />
      <input type="checkbox" aria-label="Remember me" />
      <Button variant="primary" className="h-12">Save</Button>
      <Button variant="primary" onClick={() => router.push("/next")}>Next</Button>
    </div>
  );
}
`;
const checks = await Promise.all(
  setups
    .filter((setup) => !setup.add)
    .map(async (setup) => {
      const where = join(setup.dir, setup.runIn ?? "");
      const own = setup.runIn ? 1 : 0; // the monorepo's app has its own page.tsx
      const failures = [];
      const fresh = await attempt(where, ["check"]);
      if (fresh.status !== 0 || !fresh.output.includes(`Checked ${own} file${own === 1 ? "" : "s"} against the design rules: no problems.`)) failures.push(`fresh, it doesn't pass with only the project's own ${own} file(s) checked:\n${fresh.output}`);
      if (fresh.output.includes("don't match")) failures.push(`fresh, it says a component and its guide don't match:\n${fresh.output}`);
      // Every component with a guide starts with the comment naming it, stamped as its guide is (a JavaScript copy too).
      const uiFolder = join(setup.dir, setup.expect.ui);
      for (const name of readdirSync(uiFolder).filter((f) => f.endsWith(".md"))) {
        const component = join(uiFolder, name.replace(/\.md$/, setup.expect.javascript ? ".jsx" : ".tsx"));
        const stamp = existsSync(component) ? headerStamp(readFileSync(component, "utf8")) : null;
        if (!stamp || stamp !== guideStamp(readFileSync(join(uiFolder, name), "utf8"))) failures.push(`${name.replace(/\.md$/, "")} doesn't start with the comment naming its guide, stamped as the guide is`);
      }
      const file = `planted.${setup.expect.javascript ? "jsx" : "tsx"}`;
      writeFileSync(join(where, file), planted);
      const caught = await attempt(where, ["check"]);
      const parsed = !setup.expect.javascript;
      const want = [
        `${file}:6  rule 3`,
        `${file}:6  rule 12`,
        `${file}:6  rule 7`,
        ...(parsed ? [`${file}:7  rule 19`, `${file}:12  rule 22`, `${file}:13  rule 23`, `${file}:13  rule 24`] : []),
        `${file}:10  rule 21`,
      ];
      if (caught.status !== 1 || want.some((w) => !caught.output.includes(w)) || caught.output.includes(`${file}:11`) || !caught.output.includes(`${want.length} problems in 1 file`))
        failures.push(`it doesn't catch the planted file's ${want.length} problems, and only those:\n${caught.output}`);
      if (parsed === caught.output.includes("weren't checked")) failures.push(`it ${parsed ? "says" : "doesn't say"} that rules 17 to 19 and 22 to 24 weren't checked:\n${caught.output}`);
      // --json: the same problems as data, each pointing to a guide section here that names it.
      const asJson = await attempt(where, ["check", "--json"]);
      let result = null;
      try {
        result = JSON.parse(asJson.stdout);
      } catch {}
      const lands = (p) => {
        if (!p.guide) return false;
        const guide = join(where, p.guide.file);
        if (!existsSync(guide)) return false;
        const text = readFileSync(guide, "utf8").replace(/\r\n/g, "\n");
        const at = text.indexOf(`\n## ${p.guide.heading}\n`);
        const body = at < 0 ? "" : text.slice(at + 1).split(/\n## /)[0];
        return at >= 0 && (p.rule === 3 || p.rule === 7 || p.rule === 12 || body.includes(`(rule ${p.rule})`));
      };
      if (
        asJson.status !== 1 ||
        !result ||
        result.ok !== false ||
        result.problems.length !== want.length ||
        want.some((w) => !result.problems.some((p) => `${p.file}:${p.line}  rule ${p.rule}` === w)) ||
        !result.problems.every(lands)
      )
        failures.push(`check --json doesn't give the planted file's ${want.length} problems, each with a guide section here that explains it:\n${asJson.output}`);
      const pointed = /See "The system around it" in (\S+\.md)\./.exec(caught.output)?.[1];
      if (!pointed || !existsSync(join(where, pointed))) failures.push(`the check's problems don't point to the guide section that explains them:\n${caught.output}`);
      // A path checks just what it names.
      const one = await attempt(where, ["check", file]);
      if (one.status !== 1 || !one.output.includes("of 1 file checked")) failures.push(`check ${file} doesn't check just that file:\n${one.output}`);
      rmSync(join(where, file));
      return [setup, failures];
    }),
);
const checkFailures = checks.filter(([, f]) => f.length);

/* ---------- morph-ds mcp, in every project morph-ds set up, and before there's one ---------- */
/**
 * A session with morph-ds's MCP server, as a host runs it: started in the project, spoken to one
 * JSON-RPC message per line. Every line it writes must be one of those messages; anything else on
 * its stdout would break the host.
 */
function mcpSession(where, args = []) {
  const child = spawn(process.execPath, [cli, "mcp", ...args], { cwd: where, stdio: ["pipe", "pipe", "pipe"] });
  const waiting = new Map();
  const stray = [];
  let buffer = "";
  let stderr = "";
  child.stderr.on("data", (d) => (stderr += d));
  child.stdout.on("data", (d) => {
    buffer += d;
    for (let i; (i = buffer.indexOf("\n")) >= 0; ) {
      const line = buffer.slice(0, i);
      buffer = buffer.slice(i + 1);
      let message = null;
      try {
        message = JSON.parse(line);
      } catch {}
      if (message?.jsonrpc !== "2.0") stray.push(line);
      else if (waiting.has(message.id)) waiting.get(message.id)(message);
      else stray.push(line);
    }
  });
  let next = 1;
  const send = (line) => child.stdin.write(line + "\n");
  const ask = (method, params) =>
    new Promise((resolve, reject) => {
      const id = next++;
      const timer = setTimeout(() => reject(new Error(`no answer to ${method} in 30s; stderr: ${stderr}`)), 30000);
      waiting.set(id, (message) => {
        clearTimeout(timer);
        waiting.delete(id);
        resolve(message);
      });
      send(JSON.stringify({ jsonrpc: "2.0", id, method, ...(params && { params }) }));
    });
  /** A tool's text, and whether it came back as an error. */
  const tool = async (name, args = {}) => {
    const answer = await ask("tools/call", { name, arguments: args });
    return { text: answer.result?.content?.[0]?.text ?? "", isError: Boolean(answer.result?.isError), error: answer.error };
  };
  const start = async (protocolVersion = "2025-06-18") => {
    const init = await ask("initialize", { protocolVersion, capabilities: {}, clientInfo: { name: "registry-test", version: "0" } });
    send(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }));
    return init;
  };
  const close = async () => {
    child.stdin.end();
    const status = await new Promise((resolve) => (child.exitCode !== null ? resolve(child.exitCode) : child.on("close", resolve)));
    return { status, stray: [...stray, ...(buffer.trim() ? [buffer] : [])], stderr };
  };
  return { ask, send, tool, start, close };
}
/** The text after the note morph-ds puts above a guide it hands over. */
const guideText = (text) => text.replace(/^<!-- [^\n]* -->\n\n/, "");
const lf = (text) => text.replace(/\r\n/g, "\n").trim();
const catalogue = JSON.parse(readFileSync(join(base, "public/r/catalog.json"), "utf8"));

const mcpChecks = await Promise.all(
  setups
    .filter((setup) => !setup.add)
    .map(async (setup) => {
      const where = join(setup.dir, setup.runIn ?? "");
      const failures = [];
      const mcp = mcpSession(where);
      try {
        const init = await mcp.start();
        const listed = await mcp.ask("tools/list");
        const names = listed.result?.tools?.map((t) => t.name).sort().join(" ");
        if (init.result?.protocolVersion !== "2025-06-18" || !init.result?.instructions || init.result.instructions.length > 4096) failures.push(`initialize doesn't answer in the client's version with instructions under 4,096 characters:\n${JSON.stringify(init)}`);
        if (names !== "add_command check find_components get_guides project_info") failures.push(`it doesn't list its five tools: ${names}`);
        if (!listed.result?.tools?.every((t) => t.annotations?.readOnlyHint === true)) failures.push("a tool isn't marked read-only");

        // project_info is morph-ds info --json, and sees every component added here, each as added.
        const info = await mcp.tool("project_info");
        const fromCli = JSON.parse((await attempt(where, ["info", "--json"])).stdout);
        const seen = JSON.parse(info.text);
        const uiHere = relative(where, join(setup.dir, setup.expect.ui)).replaceAll("\\", "/");
        const guided = readdirSync(join(setup.dir, setup.expect.ui)).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, "")).sort();
        if (JSON.stringify(seen) !== JSON.stringify(fromCli)) failures.push(`project_info isn't what morph-ds info --json says:\n${info.text}`);
        if (seen.ui !== uiHere || seen.language !== (setup.expect.javascript ? "javascript" : "typescript") || seen.components.map((c) => c.name).sort().join() !== guided.join())
          failures.push(`project_info doesn't see the ${guided.length} components in ${uiHere}:\n${info.text}`);
        if (seen.components.some((c) => c.edited || c.mismatched)) failures.push(`project_info says a component was changed or doesn't match its guide, fresh:\n${info.text}`);

        // A guide comes from beside the component added here: the file itself, or just the sections asked for.
        const buttonGuide = read(join(setup.dir, setup.expect.ui, "button.md"));
        const whole = await mcp.tool("get_guides", { names: ["button"] });
        if (lf(guideText(whole.text)) !== lf(buttonGuide)) failures.push(`get_guides button isn't the guide beside the Button here:\n${whole.text.slice(0, 400)}`);
        const rules = await mcp.tool("get_guides", { names: ["Button"], sections: ["rules"] });
        if (!rules.text.includes("\n## Rules\n") || rules.text.includes("\n## Use\n") || !rules.text.includes("# Button")) failures.push(`get_guides with sections: ["rules"] doesn't give just the Rules after the opening lines:\n${rules.text}`);
        // Another name finds the component; a recipe's guide is the one the registry serves.
        const byAlias = await mcp.tool("get_guides", { names: ["drawer"], sections: ["use"] });
        if (!byAlias.text.includes("# Sheet") || !byAlias.text.includes(`In morph-ds, "drawer" is the Sheet.`)) failures.push(`get_guides drawer doesn't give the Sheet's guide, saying that's what a drawer is here:\n${byAlias.text.slice(0, 300)}`);
        const recipe = catalogue.recipes[0];
        const recipeGuide = await mcp.tool("get_guides", { names: [recipe.name] });
        if (lf(guideText(recipeGuide.text)) !== lf(read(join(base, "public/recipes", `${recipe.id}.md`)))) failures.push(`get_guides "${recipe.name}" isn't the recipe's guide:\n${recipeGuide.text.slice(0, 300)}`);

        // check is morph-ds check --json.
        const checked = await mcp.tool("check");
        const checkedCli = (await attempt(where, ["check", "--json"])).stdout;
        if (checked.isError || JSON.stringify(JSON.parse(checked.text)) !== JSON.stringify(JSON.parse(checkedCli))) failures.push(`check isn't what morph-ds check --json says:\n${checked.text}`);

        // find_components and add_command know what's here, what's planned, and how this project runs morph-ds.
        const found = await mcp.tool("find_components", { query: "drawer" });
        if (!found.text.split("\n").find((l) => l.startsWith("- "))?.startsWith(`- **Sheet** (added here: ${uiHere}/sheet.${setup.expect.javascript ? "jsx" : "tsx"}`)) failures.push(`find_components drawer doesn't put the Sheet added here first:\n${found.text}`);
        const command = await mcp.tool("add_command", { names: ["drawer", "dialog"] });
        if (!command.text.includes("npx morph-ds add sheet\n") || !command.text.includes(`In morph-ds, "drawer" is the Sheet.`) || !command.text.includes("Sheet is already added") || !command.text.includes("Dialog is planned"))
          failures.push(`add_command doesn't give the command, say the Sheet is already added and the Dialog planned:\n${command.text}`);
      } catch (error) {
        failures.push(`the session broke: ${error.message}`);
      }
      const { stray } = await mcp.close();
      if (stray.length) failures.push(`it wrote something other than its answers on stdout:\n${stray.join("\n")}`);
      return [setup, failures];
    }),
);
const mcpFailures = mcpChecks.filter(([, f]) => f.length);

/* ---------- morph-ds's edges: wrong input and projects it can't serve fail clearly; the project's own files are respected ---------- */
/** Runs morph-ds and returns how it ended, without failing the test (node itself, so no shell and no quoting). */
async function attempt(where, args, env = {}) {
  const child = spawn(process.execPath, [cli, ...args], { cwd: where, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, ...env } });
  let output = "";
  let stdout = "";
  child.stdout.on("data", (d) => {
    output += d;
    stdout += d;
  });
  child.stderr.on("data", (d) => (output += d));
  const status = await new Promise((resolve) => child.on("close", resolve));
  return { status, output, stdout };
}
const edges = project("registry-test-edges", plain("registry-test-edges", false));
const stylesheetOf = join(edges, "app/globals.css");
const theme = ["add", "theme", "--registry", registryUrl, "--skip-install"];
const importLine = '@import "./morph-ds.css";';
const monorepo = setups.find((s) => s.name === "registry-test-monorepo").dir;
const edgeCases = [
  ["a misspelt option fails, rather than being ignored", async () => {
    const r = await attempt(edges, ["add", "button", "--overwite", "--registry", registryUrl]);
    return r.status === 1 && r.output.includes("Unknown option --overwite");
  }],
  ["an option with no value fails", async () => {
    const r = await attempt(edges, ["add", "button", "--registry"]);
    return r.status === 1 && r.output.includes("--registry needs a value");
  }],
  ["a registry answering with a web page fails clearly", async () => {
    const r = await attempt(edges, ["add", "button", "--registry", `${host}/not-json/{name}`]);
    return r.status === 1 && r.output.includes("isn't JSON");
  }],
  ["a file that would land outside the project is refused, and nothing is written, not even the files before it", async () => {
    const r = await attempt(edges, ["add", "escape", "--registry", `${host}/escape/{name}.json`]);
    return r.status === 1 && r.output.includes("outside the project") && !existsSync(join(edges, "../escaped.ts")) && !existsSync(join(edges, "lib/fine.ts"));
  }],
  ["a kind of file morph-ds doesn't place fails clearly, with nothing written", async () => {
    const r = await attempt(edges, ["add", "hook", "--registry", `${host}/hook/{name}.json`, "--skip-install"]);
    return r.status === 1 && r.output.includes("doesn't place") && !existsSync(join(edges, "hooks")) && !existsSync(join(edges, "components/ui/use-hook.ts"));
  }],
  ["--cwd=<folder> installs into that folder", async () => {
    const r = await attempt(tmpdir(), ["add", "theme", `--cwd=${edges}`, "--registry", registryUrl, "--skip-install"]);
    return r.status === 0 && existsSync(join(edges, "app/morph-ds.css"));
  }],
  ["a stylesheet with Windows line endings keeps them", async () => {
    writeFileSync(stylesheetOf, '@import "tailwindcss";\r\n/* mine */\r\n');
    const r = await attempt(edges, theme);
    return r.status === 0 && readFileSync(stylesheetOf, "utf8") === `@import "tailwindcss";\r\n${importLine}\r\n/* mine */\r\n`;
  }],
  ["adding again doesn't import the theme twice", async () => {
    const r = await attempt(edges, theme);
    return r.status === 0 && readFileSync(stylesheetOf, "utf8").split(importLine).length === 2;
  }],
  ["an import on the file's last line gets its own line", async () => {
    writeFileSync(stylesheetOf, '@import "tailwindcss";');
    const r = await attempt(edges, theme);
    return r.status === 0 && readFileSync(stylesheetOf, "utf8") === `@import "tailwindcss";\n${importLine}\n`;
  }],
  ["without components.json, the one path tsconfig maps (T3's \"~/*\") is the root alias", async () => {
    const dir = project("registry-test-tilde", {
      "package.json": packageJson("registry-test-tilde"),
      "tsconfig.json": { compilerOptions: { ...compilerOptions, paths: { "~/*": ["./src/*"] } } },
      "src/styles/globals.css": sheet,
    });
    const r = await attempt(dir, ["add", "button", "--registry", registryUrl, "--skip-install"]);
    return r.status === 0 && existsSync(join(dir, "src/lib/cn.ts")) && read(join(dir, "src/components/ui/button.tsx")).includes('from "~/lib/cn"');
  }],
  ["of two paths an alias matches, the longer one places the files, as TypeScript resolves their imports", async () => {
    const dir = project("registry-test-longest", {
      "package.json": packageJson("registry-test-longest"),
      "tsconfig.json": { compilerOptions: { ...compilerOptions, paths: { "@/*": ["./*"], "@/kit/*": ["./src/kit/*"] } } },
      "components.json": componentsJson("app/globals.css", { ...aliasesUnder("@"), ui: "@/kit" }),
      "app/globals.css": sheet,
    });
    const r = await attempt(dir, ["add", "button", "--skip-install"]);
    return r.status === 0 && existsSync(join(dir, "src/kit/button.tsx")) && existsSync(join(dir, "src/kit/button.md")) && !existsSync(join(dir, "kit"));
  }],
  ["components.json may name the registry as { url }, as shadcn's allows", async () => {
    const dir = project("registry-test-url", { ...plain("registry-test-url", true), "components.json": { ...componentsJson("app/globals.css", aliasesUnder("@")), registries: { [namespace]: { url: registryUrl } } } });
    const r = await attempt(dir, ["add", "theme", "--skip-install"]);
    return r.status === 0 && existsSync(join(dir, "app/morph-ds.css"));
  }],
  ["without components.json, a jsconfig.json and no tsconfig.json means JavaScript: .jsx and .js files", async () => {
    const dir = project("registry-test-jsconfig", { "package.json": packageJson("registry-test-jsconfig"), "jsconfig.json": { compilerOptions: { paths: { "@/*": ["./*"] } } }, "app/globals.css": sheet });
    const r = await attempt(dir, ["add", "button", "--registry", registryUrl, "--skip-install"]);
    return r.status === 0 && existsSync(join(dir, "components/ui/button.jsx")) && existsSync(join(dir, "lib/cn.js")) && !existsSync(join(dir, "components/ui/button.tsx"));
  }],
  ["\"tsx\" in components.json decides over the config file there", async () => {
    const dir = project("registry-test-tsx", { ...plain("registry-test-tsx", true), "components.json": { ...componentsJson("app/globals.css", aliasesUnder("@")), tsx: false } });
    const r = await attempt(dir, ["add", "button", "--skip-install"]);
    return r.status === 0 && existsSync(join(dir, "components/ui/button.jsx")) && !existsSync(join(dir, "components/ui/button.tsx"));
  }],
  ["a JavaScript project and a registry with no JavaScript copies fail clearly, with nothing written", async () => {
    const dir = project("registry-test-no-js", { "package.json": packageJson("registry-test-no-js"), "jsconfig.json": { compilerOptions: { paths: { "@/*": ["./*"] } } }, "app/globals.css": sheet });
    const r = await attempt(dir, ["add", "plain", "--registry", `${host}/no-js/{name}.json`, "--skip-install"]);
    return r.status === 1 && r.output.includes("no JavaScript copy") && !existsSync(join(dir, "components"));
  }],
  ["no tsconfig.json or jsconfig.json, or no alias in it, fails with what to add", async () => {
    const dir = project("registry-test-bare", { "package.json": packageJson("registry-test-bare"), "app/globals.css": sheet });
    const none = await attempt(dir, ["add", "button", "--registry", registryUrl, "--skip-install"]);
    writeFileSync(join(dir, "tsconfig.json"), JSON.stringify({ compilerOptions }));
    const noAlias = await attempt(dir, ["add", "button", "--registry", registryUrl, "--skip-install"]);
    return none.status === 1 && none.output.includes("There's no tsconfig.json or jsconfig.json") && noAlias.status === 1 && noAlias.output.includes('"@/*": ["./*"]') && !existsSync(join(dir, "components"));
  }],
  ["a Tailwind prefix, in components.json or the stylesheet, is turned away rather than leaving the components unstyled", async () => {
    const files = plain("registry-test-prefix", true);
    const dir = project("registry-test-prefix", { ...files, "components.json": { ...files["components.json"], tailwind: { ...files["components.json"].tailwind, prefix: "tw" } } });
    const named = await attempt(dir, ["add", "button", "--skip-install"]);
    writeFileSync(join(dir, "components.json"), JSON.stringify(files["components.json"]));
    writeFileSync(join(dir, "app/globals.css"), '@import "tailwindcss" prefix(tw);\n');
    const imported = await attempt(dir, ["add", "button", "--skip-install"]);
    return [named, imported].every((r) => r.status === 1 && r.output.includes("prefix (tw)")) && !existsSync(join(dir, "components"));
  }],
  ["a ui alias into a workspace package with no components.json fails with what to add", async () => {
    const dir = project("registry-test-loose", {
      "apps/web/package.json": { name: "web", private: true },
      "apps/web/tsconfig.json": { compilerOptions: { ...compilerOptions, paths: { "@/*": ["./*"], "@workspace/ui/*": ["../../packages/ui/src/*"] } } },
      "apps/web/components.json": componentsJson("app/globals.css", { ...aliasesUnder("@"), ui: "@workspace/ui/components" }),
      "apps/web/app/globals.css": sheet,
      "packages/ui/package.json": { name: "@workspace/ui", version: "0.0.0", private: true },
      "packages/ui/tsconfig.json": { compilerOptions: { ...compilerOptions, paths: { "@workspace/ui/*": ["./src/*"] } } },
    });
    const r = await attempt(join(dir, "apps/web"), ["add", "button", "--skip-install"]);
    return r.status === 1 && r.output.includes("has no components.json") && !existsSync(join(dir, "packages/ui/src")) && !existsSync(join(dir, "apps/web/components"));
  }],
  ["a monorepo app may name the ui package by a tsconfig path instead", async () => {
    const appTsconfig = join(monorepo, "apps/web/tsconfig.json");
    const was = readFileSync(appTsconfig, "utf8");
    const config = JSON.parse(was);
    config.compilerOptions.paths["@workspace/ui/*"] = ["../../packages/ui/src/*"];
    writeFileSync(appTsconfig, JSON.stringify(config));
    rmSync(join(monorepo, "packages/ui/src/components/button.tsx"), { force: true });
    const r = await attempt(join(monorepo, "apps/web"), ["add", "button", "--skip-install"]);
    writeFileSync(appTsconfig, was);
    return r.status === 0 && r.output.includes("to ../../packages/ui,") && existsSync(join(monorepo, "packages/ui/src/components/button.tsx")) && !existsSync(join(monorepo, "apps/web/components"));
  }],
  // The check.
  ["the check in a project with no morph-ds theme fails with what to do, as JSON too with --json", async () => {
    const dir = project("registry-test-check-bare", plain("registry-test-check-bare", false));
    const r = await attempt(dir, ["check"]);
    const j = await attempt(dir, ["check", "--json"]);
    let result = null;
    try {
      result = JSON.parse(j.stdout);
    } catch {}
    return r.status === 1 && r.output.includes("no morph-ds theme") && r.output.includes("morph-ds add") && j.status === 1 && result?.ok === false && result.error.includes("no morph-ds theme");
  }],
  ["the check holds a project only to the components it has: with just the Button, a raw table and input pass", async () => {
    const dir = project("registry-test-check-few", plain("registry-test-check-few", false));
    const added = await attempt(dir, ["add", "button", "--registry", registryUrl, "--skip-install", "--no-agents-md"]);
    writeFileSync(join(dir, "app/raw.tsx"), 'export function Raw() {\n  return (\n    <table>\n      <tbody />\n    </table>\n  );\n}\nexport const Search = () => <input aria-label="Search" />;\n');
    const r = await attempt(dir, ["check"]);
    return added.status === 0 && r.status === 0 && r.output.includes("no problems");
  }],
  ["the check says when a component and its guide don't match, without failing for it", async () => {
    const dir = project("registry-test-check-stamp", plain("registry-test-check-stamp", false));
    const added = await attempt(dir, ["add", "button", "--registry", registryUrl, "--skip-install", "--no-agents-md"]);
    const guide = join(dir, "components/ui/button.md");
    writeFileSync(guide, readFileSync(guide, "utf8").replace(/^(Version [^\n`]*)`[0-9a-f]{8}`/m, "$1`00000000`"));
    const r = await attempt(dir, ["check"]);
    return added.status === 0 && r.status === 0 && r.output.includes("don't match") && r.output.includes("its guide is for 00000000") && r.output.includes("morph-ds add button --overwrite");
  }],
  ["the check sees a component edited since it was added, but not one a formatter rewrote, and fails for neither", async () => {
    const dir = project("registry-test-check-edited", plain("registry-test-check-edited", false));
    const added = await attempt(dir, ["add", "button", "--registry", registryUrl, "--skip-install", "--no-agents-md"]);
    const component = join(dir, "components/ui/button.tsx");
    const recorded = /^\/\/ morph-ds button [0-9a-f]{8} \(as installed: [0-9a-f]{8}\)\. /.test(readFileSync(component, "utf8"));
    const fresh = await attempt(dir, ["check"]);
    // A formatter's work: other quotes, no semicolons, other line endings, blank lines between statements.
    writeFileSync(component, readFileSync(component, "utf8").replaceAll('"', "'").replace(/;\n/g, "\n\n").replace(/\n/g, "\r\n"));
    const formatted = await attempt(dir, ["check"]);
    writeFileSync(component, readFileSync(component, "utf8") + "export const ours = 1\r\n");
    const edited = await attempt(dir, ["check"]);
    const says = "has been changed here since morph-ds added it";
    return (
      added.status === 0 && recorded && fresh.status === 0 && !fresh.output.includes(says) && formatted.status === 0 && !formatted.output.includes(says) && edited.status === 0 && edited.output.includes(says)
    );
  }],
  ["the check leaves out exactly the lib files the registry installs", async () => {
    const installed = registry.items.flatMap((i) => (i.files ?? []).filter((f) => f.type === "registry:lib").map((f) => basename(f.path).replace(/\.[jt]sx?$/, "")));
    return JSON.stringify([...new Set(installed)].sort()) === JSON.stringify([...systemLibFiles].sort());
  }],
  // The note in AGENTS.md. MORPH_DS_ANSWER answers the question as a person would at the terminal.
  ["setting up with no one to ask writes no note, and says how to add it", async () => {
    const dir = project("registry-test-note-unasked", plain("registry-test-note-unasked", false));
    const r = await attempt(dir, theme);
    return r.status === 0 && !existsSync(join(dir, "AGENTS.md")) && r.output.includes("morph-ds add theme --agents-md");
  }],
  ["at the question, yes or Enter writes the note and no leaves AGENTS.md alone", async () => {
    const answered = async (answer) => {
      const dir = project("registry-test-note-answer", plain("registry-test-note-answer", false));
      const r = await attempt(dir, theme, { MORPH_DS_ANSWER: answer });
      return r.status === 0 && existsSync(join(dir, "AGENTS.md")) && read(join(dir, "AGENTS.md")) === agentsBlock();
    };
    const no = project("registry-test-note-no", plain("registry-test-note-no", false));
    const r = await attempt(no, theme, { MORPH_DS_ANSWER: "n" });
    return (await answered("y")) && (await answered("")) && r.status === 0 && !existsSync(join(no, "AGENTS.md"));
  }],
  ["a note already there is updated in place, never twice, the rest of AGENTS.md and its line endings kept", async () => {
    const dir = project("registry-test-note-update", plain("registry-test-note-update", false));
    const old = `${noteStart}\r\nAn older note.\r\n<!-- morph-ds:end -->\r\n`;
    writeFileSync(join(dir, "AGENTS.md"), `# Ours\r\n\r\n${old}## After\r\nMore of ours.\r\n`);
    const first = await attempt(dir, theme);
    const second = await attempt(dir, theme);
    const text = readFileSync(join(dir, "AGENTS.md"), "utf8");
    return first.status === 0 && second.status === 0 && text === `# Ours\r\n\r\n${agentsBlock().replace(/\n/g, "\r\n")}## After\r\nMore of ours.\r\n` && text.split(noteStart).length === 2;
  }],
  ["--no-agents-md leaves AGENTS.md alone, whatever the answer; with --agents-md too, it fails", async () => {
    const dir = project("registry-test-note-off", plain("registry-test-note-off", false));
    const off = await attempt(dir, [...theme, "--no-agents-md"], { MORPH_DS_ANSWER: "y" });
    const both = await attempt(dir, [...theme, "--agents-md", "--no-agents-md"]);
    return off.status === 0 && both.status === 1 && both.output.includes("opposite") && !existsSync(join(dir, "AGENTS.md"));
  }],
  ["with a CLAUDE.md, the note is imported from it once (Claude Code reads only CLAUDE.md then), its own text and line endings kept; declined, CLAUDE.md is left alone", async () => {
    const own = "# Acme\r\n\r\nOur Claude notes.\r\n";
    const dir = project("registry-test-note-claude", plain("registry-test-note-claude", false));
    writeFileSync(join(dir, "CLAUDE.md"), own);
    const first = await attempt(dir, theme, { MORPH_DS_ANSWER: "y" });
    const second = await attempt(dir, theme);
    const text = readFileSync(join(dir, "CLAUDE.md"), "utf8");
    const imported = text.startsWith("# Acme\r\n\r\nOur Claude notes.\r\n\r\n") && /\r\n@AGENTS\.md\r\n$/.test(text) && text.split("@AGENTS.md").length === 2;
    // In .claude/CLAUDE.md, the import reaches up to the project's AGENTS.md.
    const nested = project("registry-test-note-claude-dir", plain("registry-test-note-claude-dir", false));
    mkdirSync(join(nested, ".claude"), { recursive: true });
    writeFileSync(join(nested, ".claude/CLAUDE.md"), "# Ours\n");
    const inner = await attempt(nested, theme, { MORPH_DS_ANSWER: "y" });
    const declined = project("registry-test-note-claude-no", plain("registry-test-note-claude-no", false));
    writeFileSync(join(declined, "CLAUDE.md"), own);
    const no = await attempt(declined, theme, { MORPH_DS_ANSWER: "n" });
    return (
      first.status === 0 && second.status === 0 && imported && first.output.includes("CLAUDE.md") &&
      inner.status === 0 && /\n@\.\.\/AGENTS\.md\n$/.test(readFileSync(join(nested, ".claude/CLAUDE.md"), "utf8")) &&
      no.status === 0 && readFileSync(join(declined, "CLAUDE.md"), "utf8") === own
    );
  }],
  ["once a project is set up, adding more doesn't ask again", async () => {
    const dir = project("registry-test-note-later", plain("registry-test-note-later", false));
    await attempt(dir, theme, { MORPH_DS_ANSWER: "n" });
    const later = await attempt(dir, ["add", "button", "--registry", registryUrl, "--skip-install"], { MORPH_DS_ANSWER: "y" });
    return later.status === 0 && existsSync(join(dir, "components/ui/button.tsx")) && !existsSync(join(dir, "AGENTS.md")) && !later.output.includes("--agents-md");
  }],
  // The registry morph-ds carries: the one built here, used when nothing names another.
  ["the registry inside morph-ds is the one built here, file for file", async () => {
    const carried = join(base, "cli/registry");
    const same = (folder) => {
      const here = readdirSync(join(base, "public", folder)).sort();
      return here.join() === readdirSync(join(carried, folder)).sort().join() && here.every((f) => readFileSync(join(base, "public", folder, f)).equals(readFileSync(join(carried, folder, f))));
    };
    return existsSync(carried) && same("r") && same("recipes");
  }],
  ["with no registry named, add uses the one morph-ds carries, and the files are the same", async () => {
    const dir = project("registry-test-carried", plain("registry-test-carried", false));
    const r = await attempt(dir, ["add", "button", "--skip-install", "--no-agents-md"]);
    const plainOne = setups.find((s) => s.name === "registry-test-plain").dir;
    return r.status === 0 && read(join(dir, "components/ui/button.tsx")) === read(join(plainOne, "components/ui/button.tsx")) && read(join(dir, "components/ui/button.md")) === read(join(plainOne, "components/ui/button.md"));
  }],
  ["info --json reads a project, and says what stops it as JSON", async () => {
    const r = await attempt(tmpdir(), ["info", "--json", `--cwd=${edges}`]);
    const empty = mkdtempSync(join(tmpdir(), "registry-test-empty-"));
    projects.push(empty);
    const none = await attempt(empty, ["info", "--json"]);
    const info = JSON.parse(r.stdout);
    const error = JSON.parse(none.stdout);
    return r.status === 0 && info.ok === true && info.ui === "components/ui" && none.status === 1 && error.ok === false && error.error.includes("tsconfig.json");
  }],
  // The MCP server before there's a project: it still finds and serves the system, from the registry.
  ["before there's a project, the MCP finds components, serves guides from the registry and the add command, and says what it can't do", async () => {
    const empty = mkdtempSync(join(tmpdir(), "registry-test-mcp-empty-"));
    projects.push(empty);
    const mcp = mcpSession(empty);
    await mcp.start();
    const found = await mcp.tool("find_components", { query: "modal" });
    const sheet = await mcp.tool("get_guides", { names: ["sheet"] });
    const builtSheet = built.sheet.files.find((f) => f.path.endsWith(".md")).content;
    const info = await mcp.tool("project_info");
    const check = await mcp.tool("check");
    const command = await mcp.tool("add_command", { names: ["toast"] });
    const { stray, status } = await mcp.close();
    return (
      found.text.includes("**Dialog** (planned, not built yet)") && found.text.includes("Until it exists:") &&
      lf(guideText(sheet.text)) === lf(builtSheet) && sheet.text.includes("isn't added to this project yet") &&
      !info.isError && info.text.includes("There's no project here") &&
      check.isError && check.text.includes("tsconfig.json") &&
      command.text.includes("npx morph-ds add toast") && command.text.includes("can't read the project here yet") &&
      !stray.length && status === 0
    );
  }],
  ["in a JavaScript project, the MCP hands over a guide not yet added with its examples in JavaScript", async () => {
    const dir = project("registry-test-mcp-js", { "package.json": { name: "registry-test-mcp-js", private: true }, "jsconfig.json": { compilerOptions: { paths: { "@/*": ["./*"] } } }, "app/globals.css": sheet });
    const mcp = mcpSession(dir);
    await mcp.start();
    const guide = await mcp.tool("get_guides", { names: ["button"] });
    await mcp.close();
    const builtGuide = built.button.files.find((f) => f.path.endsWith(".md"));
    return lf(guideText(guide.text)) === lf(builtGuide.javascript.content) && guide.text.includes("```jsx") && !guide.text.includes("```tsx");
  }],
  ["started with --registry, the MCP reads that registry, and the add command names it, run the way the project's package manager runs things", async () => {
    const dir = project("registry-test-mcp-registry", { ...plain("registry-test-mcp-registry", false), "pnpm-lock.yaml": "lockfileVersion: '9.0'\n" });
    const mcp = mcpSession(dir, ["--registry", registryUrl]);
    await mcp.start();
    const info = JSON.parse((await mcp.tool("project_info")).text);
    const command = await mcp.tool("add_command", { names: ["button"] });
    await mcp.close();
    return info.registry.template === registryUrl && info.registry.from === "--registry" && command.text.includes(`pnpm dlx morph-ds add button --registry ${registryUrl}`);
  }],
  ["the MCP answers the protocol's mistakes as the protocol says, in the client's version or its own newest", async () => {
    const dir = mkdtempSync(join(tmpdir(), "registry-test-mcp-protocol-"));
    projects.push(dir);
    const mcp = mcpSession(dir);
    const old = await mcp.start("2024-11-05");
    const unknownMethod = await mcp.ask("resources/list");
    const unknownTool = await mcp.ask("tools/call", { name: "add", arguments: {} });
    const badArgs = await mcp.tool("get_guides", { names: "button" });
    const extra = await mcp.tool("find_components", { query: "x", limit: 3 });
    const ping = await mcp.ask("ping");
    mcp.send("{not json");
    const after = await mcp.ask("ping");
    const { stray, status } = await mcp.close();
    const newer = mcpSession(dir);
    const future = await newer.start("2099-01-01");
    await newer.close();
    // The one stray line is the parse error's answer, which has no request id to wait on.
    const parseError = stray.length === 1 && JSON.parse(stray[0]).error?.code === -32700;
    return (
      old.result.protocolVersion === "2024-11-05" && future.result.protocolVersion === "2025-11-25" &&
      unknownMethod.error?.code === -32601 && unknownTool.error?.code === -32602 &&
      badArgs.isError && badArgs.text.includes("list") && extra.isError && extra.text.includes("limit") &&
      ping.result && after.result && parseError && status === 0
    );
  }],
];
console.log("morph-ds's edges:");
const edgeFailures = [];
for (const [label, holds] of edgeCases) {
  try {
    if (!(await holds())) edgeFailures.push(label);
  } catch (error) {
    edgeFailures.push(`${label} (the case itself crashed: ${error.message})`);
  }
}

const failed = results.filter(([, r]) => r.failures.length);
for (const [setup, r] of failed) console.error(`\nThe install with ${setup.label} doesn't work:\n  ${r.failures.join("\n  ")}`);
if (edgeFailures.length) console.error(`\nmorph-ds gets these wrong:\n  ${edgeFailures.join("\n  ")}`);
for (const [setup, f] of checkFailures) console.error(`\nmorph-ds check, with ${setup.label}:\n  ${f.join("\n  ")}`);
for (const [setup, f] of mcpFailures) console.error(`\nmorph-ds mcp, with ${setup.label}:\n  ${f.join("\n  ")}`);
if (failed.length || edgeFailures.length || checkFailures.length || mcpFailures.length) finish(1);
for (const [setup, r] of results) {
  const works = setup.expect.javascript ? "it's plain JavaScript that links and runs, the Button renders" : "it type-checks";
  console.log(
    `\n${setup.label}: all ${r.shipped} files land in its own folders, its packages in ${setup.expect.packageJson}, ${works}, and all ${r.classes} token-class uses build from the installed theme.`,
  );
}
console.log(`\nmorph-ds check, in all ${checks.length} projects morph-ds set up: passes fresh, with the system's own files left out, and catches a planted file's problems by rule and line.`);
console.log(
  `\nmorph-ds mcp, in all ${mcpChecks.length} projects morph-ds set up: its five read-only tools see what info and check see, hand over the guides beside the components (or just the sections asked for) and the recipes, find by other names, and give the add command; nothing but its answers on stdout.`,
);
console.log(`\nmorph-ds gets all ${edgeCases.length} of its edges right: wrong input and projects it can't serve fail clearly, nothing lands outside the project, and the project's stylesheet keeps its form.`);
console.log(`${seconds(started)} in all.`);
if (version !== shadcnVersion) console.log(`To move to it, set shadcnVersion in lib/install.ts and shadcn in package.json to ${version}.`);
finish(0);
