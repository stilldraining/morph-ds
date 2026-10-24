// Builds the data the component pages (and, later, their AI Markdown) show, from the code
// itself, so the docs can't drift: each component's props from its own types, what it
// installs from registry.json, and the contrast its write-up names, measured from the tokens.
// Writes lib/generated/docs-data.json; with --check, fails if that file is out of date.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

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

/** A prop's type as people read it: a union of choices written out, anything else as declared. */
function typeText(symbol, decl) {
  const type = checker.getTypeOfSymbolAtLocation(symbol, decl);
  const parts = (type.isUnion() ? type.types : [type]).filter((t) => !(t.flags & ts.TypeFlags.Undefined));
  if (parts.length && parts.every((t) => t.isStringLiteral())) return parts.map((t) => `"${t.value}"`).join(" | ");
  if (parts.length && parts.every((t) => t.flags & ts.TypeFlags.BooleanLiteral)) return "boolean";
  return decl.type ? decl.type.getText() : checker.typeToString(type);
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

function apiOf(stem) {
  const file = join(ui, `${stem}.tsx`);
  const sf = program.getSourceFile(file);
  if (!sf) return null;
  const name = pascal(stem);
  const alias = sf.statements.find((s) => ts.isTypeAliasDeclaration(s) && s.name.text === `${name}Props`);
  if (!alias) return null;
  const defaults = defaultsOf(sf, name);
  const rows = [];
  for (const symbol of checker.getPropertiesOfType(checker.getTypeAtLocation(alias.name))) {
    // Only the component's own props: the element's own attributes pass through.
    const decls = (symbol.declarations ?? []).filter((d) => d.getSourceFile() === sf);
    if (!decls.length || hidden.has(symbol.name)) continue;
    const decl = decls.find((d) => d.type?.getText() !== "undefined") ?? decls[0];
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
    for (const f of it.files ?? []) if (!paths.includes(f.path)) paths.push(f.path);
    for (const dep of it.registryDependencies ?? []) {
      const depName = dep.replace(/^@ai-native\//, "");
      if (depName === "theme") theme = true;
      const child = itemOf(depName);
      if (child && depName !== "theme") walk(child);
    }
  };
  walk(item);
  return { item: item.name, packages: [...packages], files: paths, theme };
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

const data = {};
for (const stem of stems) {
  data[stem] = { api: apiOf(stem), install: installOf(stem), contrast: contrastOf(docsOf[stem]?.contrast) };
}
const json = JSON.stringify(data, null, 2) + "\n";

// Every prop the page lists says what it does: a blank cell in the API table is a gap.
const undocumented = stems.flatMap((stem) => (data[stem].api ?? []).filter((row) => !row.does).map((row) => `${stem}: ${row.name}`));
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
