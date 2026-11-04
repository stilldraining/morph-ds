// A small CSS reader for app/globals.css. It only has to understand the shapes
// used there: top-level rules, at-rules, custom properties and one level of nesting.
import { readFileSync } from "node:fs";

export const root = new URL("../../", import.meta.url);

export function readGlobals() {
  return readFileSync(new URL("app/globals.css", root), "utf8");
}

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");
const clean = (value) => value.replace(/\s+/g, " ").trim();

/** Splits one level of `selector { body }` rules, honouring nested braces. */
export function parseBlocks(source) {
  const src = stripComments(source);
  const out = [];
  let depth = 0;
  let start = 0;
  let bodyStart = 0;
  let selector = "";
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{") {
      if (depth === 0) {
        selector = clean(src.slice(start, i));
        bodyStart = i + 1;
      }
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0) {
        out.push({ selector, body: src.slice(bodyStart, i) });
        start = i + 1;
      }
    } else if (ch === ";" && depth === 0) {
      start = i + 1; // `@import "tailwindcss";`
    }
  }
  return out;
}

/** Returns the declarations of a rule body and any nested rules, e.g. `&:active { }`. */
export function parseBody(body) {
  const decls = {};
  const nested = {};
  let depth = 0;
  let buf = "";
  let nestedSelector = "";
  let nestedStart = 0;
  const src = stripComments(body);
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{") {
      if (depth === 0) {
        nestedSelector = clean(buf);
        nestedStart = i + 1;
        buf = "";
      }
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0) nested[nestedSelector] = parseBody(src.slice(nestedStart, i)).decls;
    } else if (depth === 0) {
      if (ch === ";") {
        const cut = buf.indexOf(":");
        if (cut > 0) decls[clean(buf.slice(0, cut))] = clean(buf.slice(cut + 1));
        buf = "";
      } else buf += ch;
    }
  }
  return { decls, nested };
}

/** Everything the registry and the checks need from globals.css. */
export function readTokens() {
  const rules = parseBlocks(readGlobals());
  const pick = (selector) => rules.filter((r) => r.selector === selector).map((r) => parseBody(r.body));
  const merged = (selector) => Object.assign({}, ...pick(selector).map((p) => p.decls));

  const utilities = {};
  for (const r of rules) {
    if (!r.selector.startsWith("@utility ")) continue;
    const { decls, nested } = parseBody(r.body);
    utilities[r.selector] = { ...decls, ...nested };
  }

  const strip = (name) => name.replace(/^--/, "");
  const themeVars = {};
  for (const selector of ["@theme inline", "@theme"]) {
    for (const [name, value] of Object.entries(merged(selector))) {
      // Fonts come from next/font in this app; a consuming project has its own.
      if (!name.startsWith("--font-")) themeVars[strip(name)] = value;
    }
  }

  // Attribute-scoped overrides such as [data-theme="violet-tint"] and [data-depth="shadow"].
  const attributeBlocks = {};
  for (const r of rules) {
    if (r.selector.startsWith("[")) attributeBlocks[r.selector] = { ...attributeBlocks[r.selector], ...parseBody(r.body).decls };
  }

  // Media-scoped overrides such as the small-screen display sizes: { query: { selector: decls } }.
  const mediaBlocks = {};
  for (const r of rules) {
    if (!r.selector.startsWith("@media")) continue;
    const { nested } = parseBody(r.body);
    mediaBlocks[r.selector] = { ...mediaBlocks[r.selector], ...nested };
  }

  // The body's own declarations in @layer base (not its @apply line), which a project needs too.
  const base = rules.find((r) => r.selector === "@layer base");
  const baseBody = Object.fromEntries(Object.entries((base && parseBody(base.body).nested.body) ?? {}).filter(([name]) => !name.startsWith("@")));

  return {
    root: merged(":root"),
    baseBody,
    mediaBlocks,
    tint: merged('[data-theme="violet-tint"]'),
    depth: merged('[data-depth="shadow"]'),
    attributeBlocks,
    themeVars,
    utilities,
  };
}
