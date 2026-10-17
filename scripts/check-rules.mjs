// Enforces the design system's rules on component source. They come from the Dark UI
// Elevation spec's four AI directives, plus the accessibility conventions we added.
//
//   1  no pure black                       4  one file per component, no CSS imports
//   2  no shadows (depth is lightness)     5  dark only: no `dark:` variants
//   3  no raw colours: tokens only         6  no clickable <div> or <span>
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { root } from "./lib/css.mjs";

const base = fileURLToPath(root);

// components/ui is the published surface and gets every rule. The demo and the app
// shell may import Next and each other, but still follow the colour and depth rules.
const targets = [
  { dir: "components/ui", strictImports: true, cssImports: false },
  { dir: "components/demo", strictImports: false, cssImports: false },
  { dir: "app", strictImports: false, cssImports: true }, // the root layout imports globals.css
];

const palette =
  "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|white|black";
const utilities = "bg|text|border|ring|outline|fill|stroke|from|via|to|divide|accent|caret|decoration|placeholder";

const checks = [
  { rule: 1, message: "pure black", re: /#0{3}(?:0{3})?(?![0-9a-fA-F])/g },
  {
    // Matches shadow-sm/md/lg/[...], drop-shadow and box-shadow. A bare `shadow` class is
    // not matched, because the word also appears in ordinary copy such as "casts a shadow".
    rule: 2,
    message: "shadow used for depth; lift the surface a level instead",
    re: /(?<![\w-])(?:drop-)?shadow-(?!none(?![\w-]))[\w[\]/.%-]+|(?<![\w-])drop-shadow(?![\w-])|box-?shadow/gi,
  },
  {
    // Tailwind draws rings with box-shadow. Use a border or an outline instead, so the
    // whole system computes to zero box-shadows.
    rule: 2,
    message: "ring renders as a box-shadow; use border or outline",
    re: /(?<![\w-])ring-[\w/[\].%-]+/g,
  },
  { rule: 3, message: "raw hex colour; use a token", re: /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g },
  { rule: 3, message: "raw colour function; use a token", re: /\b(?:rgba?|hsla?|oklch|oklab)\(/g },
  {
    rule: 3,
    message: "Tailwind palette colour; use a token (surface-N, foreground-*, brand-N, status)",
    re: new RegExp(`(?<![\\w-])(?:${utilities})-(?:${palette})(?:-\\d{2,3})?(?![\\w-])`, "g"),
  },
  { rule: 5, message: "dark: variant; the system is dark only", re: /(?<![\w-])dark:/g },
  { rule: 6, message: "clickable <div>/<span>; use <button> or <a>", re: /<(?:div|span)\b[^>]*\bonClick=/g },
];

const allowedImport = (spec) =>
  spec === "react" || spec === "@/lib/cn" || /^@\/components\/ui\/[\w-]+$/.test(spec);

/** Blanks out comments but keeps offsets, so reported line numbers stay right. */
const blank = (s) => s.replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/.*$/gm, (m) => m.replace(/[^\n]/g, " "));

const problems = [];
let scanned = 0;

for (const { dir, strictImports, cssImports } of targets) {
  const files = readdirSync(join(base, dir), { recursive: true }).filter((f) => /\.tsx?$/.test(f));
  for (const file of files) {
    const path = join(base, dir, file);
    const code = blank(readFileSync(path, "utf8"));
    scanned++;
    const lineOf = (index) => code.slice(0, index).split("\n").length;
    const report = (rule, message, index, snippet) =>
      problems.push(`${relative(base, path)}:${lineOf(index)}  rule ${rule}: ${message} (${snippet.trim().slice(0, 60)})`);

    for (const { rule, message, re } of checks) {
      for (const m of code.matchAll(re)) report(rule, message, m.index, m[0]);
    }

    for (const m of code.matchAll(/^\s*import\s+(?:[^"']*?from\s+)?["']([^"']+)["']/gm)) {
      const spec = m[1];
      if (/\.css$/.test(spec)) {
        if (!cssImports) report(4, "CSS import; styles live in tokens and utility classes", m.index, spec);
      } else if (strictImports && !allowedImport(spec)) {
        report(4, "components/ui may import only react, @/lib/cn and other @/components/ui files", m.index, spec);
      }
    }
  }
}

if (problems.length) {
  console.error(`${problems.length} rule violation${problems.length === 1 ? "" : "s"}:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`Checked ${scanned} files against the design rules: no violations.`);
