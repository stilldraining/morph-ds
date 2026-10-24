// Tailwind silently drops a class it does not recognise, so a typo such as
// `bg-surfce-2` produces no error and no style. This reads the built CSS and fails if
// any token class used in source is missing from it.
//
// Run `npx next build` first; it checks .next/static.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { root } from "./lib/css.mjs";

const base = fileURLToPath(root);
const staticDir = join(base, ".next", "static");

if (!existsSync(staticDir)) {
  console.error("No build output found. Run `npx next build` first.");
  process.exit(1);
}

const css = readdirSync(staticDir, { recursive: true })
  .filter((f) => f.endsWith(".css"))
  .map((f) => readFileSync(join(staticDir, f), "utf8"))
  .join("\n");

// Class selectors escape these characters with a leading backslash.
const BACKSLASH = String.fromCharCode(92);
const special = [":", "/", ".", "[", "]", "%", "(", ")", "#", ","];
const escapeClass = (cls) => special.reduce((s, ch) => s.split(ch).join(BACKSLASH + ch), cls);

// Colour token utilities, control heights (h-control-md), transition-state and the layout
// roles, widths and regions. Radius roles and layers are checked by rules:check, which
// rejects any value that is not a known name.
const prefixes =
  "bg|text|border|ring|outline|divide|accent|placeholder|fill|stroke|from|to|h|min-h|max-h|size|shadow|transition|" +
  "gap|gap-x|gap-y|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|space-x|space-y|w|min-w|max-w|basis";
const names =
  "surface|fg|line|brand|positive|warning|danger|disabled|scrim|lift|control|level|size|display|title|heading|body|label|caption|code|state|" +
  "related|group|section|gutter|safe|header|tabbar|reading|form|page|sidebar|rail|inspector";
const isTokenClass = new RegExp(`(?:^|:)(?:${prefixes})-(?:${names})`);
const token = /[^\s"'`{}()<>=,;]+/g;

// A misspelled token name (`bg-surfce-2`) does not look like a token class, so it would
// never be looked up. Flag any class whose name is within two edits of a real one.
const tokenNames = names.split("|");
// Our own type utilities, and Tailwind keywords that sit within two edits of a token name.
const ownUtilities = ["none", "left", "start", "fit"];
const nameSegment = new RegExp(`(?:^|:)(?:${prefixes})-([a-z]+)`);
function editDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}
const misspelling = (cls) => {
  const segment = nameSegment.exec(cls)?.[1];
  if (!segment || segment.length < 3 || tokenNames.includes(segment) || ownUtilities.includes(segment)) return null;
  return tokenNames.find((name) => editDistance(segment, name) <= 2) ?? null;
};

const missing = new Map();
let total = 0;
for (const dir of ["components/ui", "components/demo", "app"]) {
  if (!existsSync(join(base, dir))) continue; // e.g. no components yet
  for (const file of readdirSync(join(base, dir), { recursive: true }).filter((f) => f.endsWith(".tsx"))) {
    const source = readFileSync(join(base, dir, file), "utf8");
    const where = `${dir}/${file}`.replaceAll(BACKSLASH, "/");
    const note = (key) => {
      if (!missing.has(key)) missing.set(key, new Set());
      missing.get(key).add(where);
    };
    for (const [cls] of source.matchAll(token)) {
      // A near miss that resolves is a real utility (bg-linear-to-b is not "line"), not a typo.
      const near = misspelling(cls);
      if (near && !css.includes("." + escapeClass(cls))) {
        note(`${cls}  (looks like a misspelling of "${near}")`);
        continue;
      }
      if (!isTokenClass.test(cls)) continue;
      total++;
      if (!css.includes("." + escapeClass(cls))) note(cls);
    }
  }
}

if (missing.size) {
  console.error(`${missing.size} token class${missing.size === 1 ? "" : "es"} used in source but missing from the built CSS:`);
  for (const [cls, files] of missing) console.error(`  ${cls}  (${[...files].join(", ")})`);
  process.exit(1);
}
console.log(`All ${total} token-class uses resolve in the built CSS.`);
