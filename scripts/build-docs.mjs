// Builds the data the component pages (and, later, their AI Markdown) show, from the code
// itself, so the docs can't drift: each component's props from its own types, what it
// installs from registry.json, and the contrast its write-up names, measured from the tokens.
// Writes lib/generated/docs-data.json; with --check, fails if that file is out of date.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

import { namespace } from "../lib/install.ts";
import { readTokens } from "./lib/css.mjs";
import { over, ratio, resolver } from "./lib/contrast.mjs";

const base = join(import.meta.dirname, "..");
const out = join(base, "lib/generated/docs-data.json");
const check = process.argv.includes("--check");
const pascal = (stem) => stem.replace(/(^|-)(\w)/g, (m, d, c) => c.toUpperCase());

// Every component with a write-up beside it.
const ui = join(base, "components/ui");
const stems = readdirSync(ui).filter((f) => f.endsWith(".docs.ts")).map((f) => f.replace(/\.docs\.ts$/, "")).sort();
const docsOf = {};
for (const stem of stems) {
  const mod = await import(pathToFileURL(join(ui, `${stem}.docs.ts`)).href);
  docsOf[stem] = Object.values(mod).find((v) => v && typeof v === "object" && "name" in v);
}

/* ---------- Props, from each component's own types ---------- */
const files = stems.map((s) => join(ui, `${s}.tsx`)).filter((f) => existsSync(f));
const program = ts.createProgram(files, {
  jsx: ts.JsxEmit.Preserve,
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  baseUrl: base,
  paths: { "@/*": ["./*"] },
  strict: true,
  skipLibCheck: true,
  noEmit: true,
});
const checker = program.getTypeChecker();
// Props everyone knows, or that the system asks you not to use: left out of the table.
const hidden = new Set(["className", "children"]);

/**
 * Choices in the order the code writes them ("top" | "right" | "bottom" | "left"), following a
 * named type to its declaration: the checker's own order depends on which file it read first.
 */
function declaredOrder(node, values) {
  const written = [];
  const walk = (n) => {
    if (!n) return;
    if (ts.isLiteralTypeNode(n) && ts.isStringLiteral(n.literal)) written.push(n.literal.text);
    else if (ts.isUnionTypeNode(n) || ts.isParenthesizedTypeNode(n)) ts.forEachChild(n, walk);
    else if (ts.isTypeReferenceNode(n)) {
      let named = checker.getSymbolAtLocation(n.typeName);
      if (named && named.flags & ts.SymbolFlags.Alias) named = checker.getAliasedSymbol(named);
      for (const d of named?.declarations ?? []) if (ts.isTypeAliasDeclaration(d)) walk(d.type);
    }
  };
  walk(node);
  const known = written.filter((v, i) => values.includes(v) && written.indexOf(v) === i);
  return [...known, ...values.filter((v) => !known.includes(v))];
}

/** A prop's type as people read it: a union of choices written out, anything else as declared. */
function typeText(symbol, decl) {
  const type = checker.getTypeOfSymbolAtLocation(symbol, decl);
  const parts = (type.isUnion() ? type.types : [type]).filter((t) => !(t.flags & ts.TypeFlags.Undefined));
  if (parts.length && parts.every((t) => t.isStringLiteral())) return declaredOrder(decl.type, parts.map((t) => t.value)).map((v) => `"${v}"`).join(" | ");
  if (parts.length && parts.every((t) => t.flags & ts.TypeFlags.BooleanLiteral)) return "boolean";
  // readonly is for the code (it takes a constant list too); a reader needs only string[].
  return (decl.type ? decl.type.getText() : checker.typeToString(type)).replace(/^readonly /, "");
}

/**
 * What to pass, for a type that doesn't explain itself: the prop's own @example, else the
 * one on the type it names (IconElement's is <Download />). Nothing for plain types and
 * unions of choices.
 */
function exampleOf(symbol, decl) {
  const own = symbol.getJsDocTags(checker).find((t) => t.name === "example");
  if (own?.text) return ts.displayPartsToString(own.text).trim();
  if (!decl.type || !ts.isTypeReferenceNode(decl.type)) return null;
  let named = checker.getSymbolAtLocation(decl.type.typeName);
  if (named && named.flags & ts.SymbolFlags.Alias) named = checker.getAliasedSymbol(named);
  for (const d of named?.declarations ?? []) {
    // Only the system's own types: a library's example (React's ReactElement has one) is about that library.
    if (d.getSourceFile().fileName.includes("node_modules")) continue;
    const tag = ts.getJSDocTags(d).find((t) => t.tagName.text === "example");
    const text = tag && ts.getTextOfJSDocComment(tag.comment);
    if (text) return text.trim();
  }
  return null;
}

/** Defaults, from the destructuring in the component itself: `variant = "secondary"`. */
function defaultsOf(sourceFile, name) {
  const found = {};
  const visit = (node) => {
    if (ts.isObjectBindingPattern(node)) {
      for (const el of node.elements) if (el.initializer) found[el.name.getText()] = el.initializer.getText();
    }
    ts.forEachChild(node, visit);
  };
  for (const st of sourceFile.statements) if (ts.isFunctionDeclaration(st) && st.name?.text === name) visit(st);
  return found;
}

function apiOf(stem, name = pascal(stem)) {
  const file = join(ui, `${stem}.tsx`);
  const sf = program.getSourceFile(file);
  if (!sf) return null;
  const alias = sf.statements.find((s) => ts.isTypeAliasDeclaration(s) && s.name.text === `${name}Props`);
  if (!alias) return null;
  const defaults = defaultsOf(sf, name);
  const rows = [];
  for (const symbol of checker.getPropertiesOfType(checker.getTypeAtLocation(alias.name))) {
    // Only the component's own props: the element's own attributes pass through.
    const decls = (symbol.declarations ?? []).filter((d) => d.getSourceFile() === sf);
    if (!decls.length || hidden.has(symbol.name)) continue;
    // The declaration that says what to pass: not one that rules the prop out (never) in another branch.
    const decl = decls.find((d) => !["undefined", "never"].includes(d.type?.getText())) ?? decls[0];
    rows.push({
      at: decl.getStart(),
      name: symbol.name,
      type: typeText(symbol, decl),
      example: exampleOf(symbol, decl),
      default: defaults[symbol.name] ?? null,
      required: decls.every((d) => !d.questionToken),
      does: ts.displayPartsToString(symbol.getDocumentationComment(checker)).replace(/\s+/g, " ").trim(),
    });
  }
  // In the order they're declared; the position is only for sorting.
  rows.sort((a, b) => a.at - b.at);
  for (const row of rows) delete row.at;
  return rows;
}

/* ---------- What it installs, from registry.json ---------- */
const registry = JSON.parse(readFileSync(join(base, "registry.json"), "utf8"));
const itemOf = (name) => registry.items.find((i) => i.name === name);
function installOf(stem) {
  const item = itemOf(stem);
  if (!item) return null;
  const packages = new Set();
  const paths = [];
  let theme = false;
  const walk = (it) => {
    for (const p of it.dependencies ?? []) packages.add(p);
    // The code to copy; a component's AI guide (public/guides) comes with the CLI install but isn't code.
    for (const f of it.files ?? []) if (!f.path.startsWith("public/guides/") && !paths.includes(f.path)) paths.push(f.path);
    for (const dep of it.registryDependencies ?? []) {
      const depName = dep.replace(`${namespace}/`, "");
      if (depName === "theme") theme = true;
      const child = itemOf(depName);
      if (child && depName !== "theme") walk(child);
    }
  };
  walk(item);
  return { item: item.name, packages: [...packages], files: paths, theme };
}

// Each item, installed on its own, brings everything its code imports: a file of ours through its
// registryDependencies, a package through its own or theirs. (The install test adds every item at
// once, so a missing dependency would pass there.)
const unmet = [];
const packageOf = (spec) => spec.split("/").slice(0, spec.startsWith("@") ? 2 : 1).join("/");
const fileOwner = new Map(registry.items.flatMap((it) => (it.files ?? []).map((f) => [f.path.replace(/\.tsx?$/, ""), it.name])));
for (const item of registry.items) {
  const reach = new Set();
  const walk = (name) => {
    if (reach.has(name)) return;
    reach.add(name);
    for (const dep of itemOf(name)?.registryDependencies ?? []) walk(dep.replace(`${namespace}/`, ""));
  };
  walk(item.name);
  const packages = new Set([...reach].flatMap((name) => (itemOf(name)?.dependencies ?? []).map((d) => packageOf(d.replace(/(.)@[^/]*$/, "$1")))));
  for (const file of (item.files ?? []).filter((f) => /\.tsx?$/.test(f.path))) {
    const code = readFileSync(join(base, file.path), "utf8");
    for (const [, spec] of code.matchAll(/^\s*(?:import|export)\b[^"']*?from\s+["']([^"']+)["']/gm)) {
      if (spec.startsWith("@/") || spec.startsWith(".")) {
        const path = spec.startsWith("@/") ? spec.slice(2) : join(dirname(file.path), spec).replaceAll("\\", "/");
        const owner = fileOwner.get(path);
        if (!owner || !reach.has(owner)) unmet.push(`${item.name}: ${file.path} imports ${spec}, ${owner ? `but ${owner} isn't among its registryDependencies` : "which no item ships"}`);
      } else if (!/^(react|react-dom|next)(\/|$)/.test(spec) && !packages.has(packageOf(spec))) {
        unmet.push(`${item.name}: ${file.path} imports ${packageOf(spec)}, which neither it nor its registryDependencies install`);
      }
    }
  }
}
if (unmet.length) {
  console.error(`registry.json: an item installed on its own would be missing something:\n  ${unmet.join("\n  ")}`);
  process.exit(1);
}

// Every package an item installs is pinned to the version this repository runs and tests (its lockfile's).
const unpinned = [];
for (const item of registry.items) {
  for (const dep of item.dependencies ?? []) {
    const at = dep.lastIndexOf("@");
    const name = at > 0 ? dep.slice(0, at) : dep;
    const manifest = join(base, "node_modules", name, "package.json");
    const tested = existsSync(manifest) ? JSON.parse(readFileSync(manifest, "utf8")).version : "not installed here";
    if (at <= 0 || dep.slice(at + 1) !== tested) unpinned.push(`${item.name}: "${dep}" should be "${name}@${tested}", the version tested here`);
  }
}
if (unpinned.length) {
  console.error(`registry.json: install exactly what is tested:\n  ${unpinned.join("\n  ")}`);
  process.exit(1);
}

/* ---------- Contrast, measured from the tokens ---------- */
const { root: tokens, tint } = readTokens();
function contrastOf(pairs) {
  if (!pairs?.length) return null;
  const themes = [{}, tint].map((overrides) => resolver(tokens, overrides));
  return pairs.map(({ label, fg, on, needs }) => {
    const found = [];
    for (const get of themes) {
      const surfaces = [get("surface-recess").rgb, ...[0, 1, 2, 3, 4].map((n) => get(`surface-${n}`).rgb)];
      for (const fill of on ?? [null]) {
        for (const surface of surfaces) {
          const backdrop = fill && fill !== "surface" ? over(get(fill), surface) : surface;
          found.push(ratio(over(get(fg), backdrop), backdrop));
        }
      }
    }
    const round = (n) => Math.round(n * 100) / 100;
    return { label, needs, min: round(Math.min(...found)), max: round(Math.max(...found)) };
  });
}

/**
 * A component's other parts with props of their own (FieldError's match, SheetContent's side), in
 * the order the file exports them: each exported function with an exported <Part>Props type.
 */
function partsOf(stem) {
  const sf = program.getSourceFile(join(ui, `${stem}.tsx`));
  if (!sf) return [];
  const exported = (s) => s.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
  const types = new Set(sf.statements.filter((s) => ts.isTypeAliasDeclaration(s) && exported(s)).map((s) => s.name.text));
  return sf.statements
    .filter((s) => ts.isFunctionDeclaration(s) && exported(s) && s.name && s.name.text !== pascal(stem) && types.has(`${s.name.text}Props`))
    .map((s) => ({ name: s.name.text, api: apiOf(stem, s.name.text) }))
    .filter((p) => p.api?.length);
}

const data = {};
for (const stem of stems) {
  const parts = partsOf(stem);
  data[stem] = { api: apiOf(stem), ...(parts.length ? { parts } : {}), install: installOf(stem), contrast: contrastOf(docsOf[stem]?.contrast) };
}
const json = JSON.stringify(data, null, 2) + "\n";

// Every prop the page lists says what it does: a blank cell in the API table is a gap.
const undocumented = stems.flatMap((stem) =>
  [{ name: pascal(stem), api: data[stem].api }, ...(data[stem].parts ?? [])].flatMap((p) => (p.api ?? []).filter((row) => !row.does).map((row) => `${stem}: ${p.name} ${row.name}`)),
);
if (undocumented.length) {
  console.error(`These props have no description. Add a /** comment */ above each in its component:\n  ${undocumented.join("\n  ")}`);
  process.exit(1);
}

if (check) {
  const current = existsSync(out) ? readFileSync(out, "utf8").replace(/\r\n/g, "\n") : "";
  if (current !== json) {
    console.error("lib/generated/docs-data.json is out of date with the components. Run: npm run docs:build");
    process.exit(1);
  }
  console.log(`Docs data is up to date for ${stems.length} components.`);
} else {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, json);
  console.log(`Docs data built for ${stems.length} components: lib/generated/docs-data.json.`);
}
