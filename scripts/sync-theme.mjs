// Generates the `theme` item in registry.json from app/globals.css, so the file the
// showcase renders with and the item consumers install cannot drift apart.
//
//   node scripts/sync-theme.mjs           rewrite registry.json
//   node scripts/sync-theme.mjs --check   fail if registry.json is out of date
import { readFileSync, writeFileSync } from "node:fs";

import { readTokens, root } from "./lib/css.mjs";

const registryUrl = new URL("registry.json", root);
const registry = JSON.parse(readFileSync(registryUrl, "utf8"));
const theme = registry.items.find((item) => item.name === "theme");
if (!theme) throw new Error('registry.json has no "theme" item');

const { root: rootVars, attributeBlocks, mediaBlocks, themeVars, utilities, baseBody } = readTokens();

const next = {
  ...theme,
  title: "Dark Elevation Theme",
  description:
    "Dark-only foundations: color primitives and semantic tokens (surfaces, text, fills with hover/pressed/subtle, lines), a shadow channel switched on with data-depth=\"shadow\", an optional violet tint, type primitives and 16 roles on the 4px grid with swappable typefaces, layout (spacing roles, control heights, content widths, app regions, touch targets and safe areas), icon sizes and strokes, radius, layering, and the motion box: durations, curves, transition-state, focus-ring, loops and the reduced-motion rule.",
  cssVars: { theme: themeVars },
  css: {
    ":root": rootVars,
    ...mediaBlocks,
    ...attributeBlocks,
    ...utilities,
    ...(Object.keys(baseBody).length ? { "@layer base": { body: baseBody } } : {}),
  },
};

const same = JSON.stringify([theme.cssVars, theme.css, theme.description]) === JSON.stringify([next.cssVars, next.css, next.description]);

if (process.argv.includes("--check")) {
  if (!same) {
    console.error("registry.json's theme item is out of date with app/globals.css. Run: npm run tokens:sync");
    process.exit(1);
  }
  console.log("registry.json theme matches app/globals.css.");
} else {
  registry.items[registry.items.indexOf(theme)] = next;
  writeFileSync(registryUrl, JSON.stringify(registry, null, 2) + "\n");
  console.log(same ? "registry.json theme already up to date." : "registry.json theme regenerated from app/globals.css.");
}
