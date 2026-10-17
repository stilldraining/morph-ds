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

const { root: rootVars, tint, themeVars, utilities } = readTokens();

const next = {
  ...theme,
  title: "Dark Elevation Theme",
  description:
    "Dark-only elevation tokens: neutral surface levels 0 to 5 with an optional blue tint, a 50 to 900 brand ramp, text, action and status colors, 150ms state transitions and the Major Third type scale.",
  cssVars: { theme: themeVars },
  css: {
    ":root": rootVars,
    '[data-theme="blue-tint"]': tint,
    ...utilities,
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
