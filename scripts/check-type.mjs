// Checks the type tokens in app/globals.css: every size has a line height on the
// 4px grid, nothing is smaller than 12px, and every role points at tokens that exist.
import { readTokens } from "./lib/css.mjs";

const { root, utilities, mediaBlocks } = readTokens();
const problems = [];
const rem = (v) => (/^[\d.]+rem$/.test(v ?? "") ? parseFloat(v) * 16 : NaN);

// Every value a role or media block can point at, resolved through :root's var() aliases.
const vars = { ...root };
const resolve = (value, depth = 0) => {
  const alias = /^var\(--([\w-]+)\)$/.exec(value ?? "");
  if (!alias) return value;
  if (depth > 8 || vars[`--${alias[1]}`] === undefined) return undefined;
  return resolve(vars[`--${alias[1]}`], depth + 1);
};

// 1. Size primitives
const sizes = Object.keys(root).filter((k) => /^--size-\d+$/.test(k));
for (const key of sizes) {
  const n = key.slice("--size-".length);
  const size = rem(root[key]);
  const leading = rem(root[`--leading-${n}`]);
  if (Number.isNaN(size)) problems.push(`${key} is not a rem value`);
  if (size !== Number(n)) problems.push(`${key} is ${size}px but its name says ${n}px`);
  if (size < 12) problems.push(`${key} is below the 12px floor`);
  if (Number.isNaN(leading)) problems.push(`--leading-${n} is missing`);
  else if (leading % 4) problems.push(`--leading-${n} is ${leading}px, not on the 4px grid`);
  else if (leading < size) problems.push(`--leading-${n} is tighter than its size`);
}

// 2. Roles point at tokens that exist, and land on the grid (both display variants).
const roles = Object.entries(utilities).filter(([k]) => /^@utility text-/.test(k));
for (const [key, decls] of roles) {
  const name = key.replace("@utility ", "");
  for (const prop of ["font-family", "font-size", "line-height", "font-weight"]) {
    if (!decls[prop]) problems.push(`${name} has no ${prop}`);
    else if (resolve(decls[prop]) === undefined) problems.push(`${name} ${prop} points at a token that does not exist (${decls[prop]})`);
  }
  const lh = rem(resolve(decls["line-height"]));
  if (!Number.isNaN(lh) && lh % 4) problems.push(`${name} line height ${lh}px is off the 4px grid`);
}
for (const [query, blocks] of Object.entries(mediaBlocks)) {
  for (const [, decls] of Object.entries(blocks)) {
    for (const [prop, value] of Object.entries(decls)) {
      if (/-leading$/.test(prop)) {
        const lh = rem(resolve(value));
        if (Number.isNaN(lh) || lh % 4) problems.push(`${query}: ${prop} is not on the 4px grid (${value})`);
      }
    }
  }
}

if (problems.length) {
  console.error(`${problems.length} type problem${problems.length === 1 ? "" : "s"}:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`Type: ${sizes.length} sizes on the 4px grid, ${roles.length} roles all pointing at real tokens.`);
