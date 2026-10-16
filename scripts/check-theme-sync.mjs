// Fails if the tokens in app/globals.css and the `theme` item in registry.json
// have drifted apart. The registry is what consumers install; globals.css is
// what the showcase renders with, so the two must agree.
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const registry = JSON.parse(readFileSync(new URL("../registry.json", import.meta.url), "utf8"));
const theme = registry.items.find((item) => item.name === "theme");

function varsIn(selectorPattern) {
  const block = css.match(new RegExp(`${selectorPattern}\\s*\\{([^}]*)\\}`));
  if (!block) throw new Error(`Block ${selectorPattern} not found in globals.css`);
  const vars = {};
  for (const [, name, value] of block[1].matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    vars[name] = value.trim();
  }
  return vars;
}

const themeBlocks = [...css.matchAll(/@theme(?:\s+inline)?\s*\{([^}]*)\}/g)];
const cssTheme = {};
for (const [, body] of themeBlocks) {
  for (const [, name, value] of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) cssTheme[name] = value.trim();
}

const checks = [
  ["light (:root)", varsIn(":root"), theme.cssVars.light],
  ["dark (.dark)", varsIn("\\.dark"), theme.cssVars.dark],
  ["@theme", cssTheme, theme.cssVars.theme],
];

const problems = [];
for (const [label, local, published] of checks) {
  for (const [name, value] of Object.entries(published)) {
    if (local[name] === undefined) problems.push(`${label}: --${name} missing from globals.css`);
    else if (local[name] !== value) problems.push(`${label}: --${name} is "${local[name]}" in globals.css but "${value}" in registry.json`);
  }
  if (label !== "@theme") {
    for (const name of Object.keys(local)) {
      if (!(name in published)) problems.push(`${label}: --${name} missing from registry.json`);
    }
  }
}

for (const [rule] of Object.entries(theme.css).filter(([key]) => key.startsWith("@utility"))) {
  if (!css.includes(rule)) problems.push(`${rule} missing from globals.css`);
}

if (problems.length) {
  console.error(`Theme tokens are out of sync:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log("Theme tokens in globals.css and registry.json match.");
