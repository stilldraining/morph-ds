// Gives each file in the built registry (public/r) that holds TypeScript its JavaScript copy,
// for projects without TypeScript: beside the file, in the same item, its path and content
// as JavaScript (scripts/lib/javascript.mjs makes them). A code file becomes .jsx or .js; a
// guide keeps its name, with its examples converted and marked jsx. morph-ds installs the
// copy into a JavaScript project; shadcn's CLI ignores it and converts for itself. Runs after
// `shadcn build`, as the last step of npm run registry:build; registry:test fails if a copy
// is missing or out of date.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { javascriptCopy } from "./lib/javascript.mjs";

const built = join(import.meta.dirname, "../public/r");
let copies = 0;
for (const name of readdirSync(built).filter((f) => f.endsWith(".json") && f !== "registry.json")) {
  const path = join(built, name);
  const item = JSON.parse(readFileSync(path, "utf8"));
  let changed = false;
  for (const file of item.files ?? []) {
    const copy = javascriptCopy(file);
    if (!copy) continue;
    file.javascript = copy;
    changed = true;
    copies++;
  }
  // As shadcn's build writes it: two-space JSON, no newline at the end.
  if (changed) writeFileSync(path, JSON.stringify(item, null, 2));
}
console.log(`JavaScript copies of ${copies} files, each the same program as Babel's own conversion, in public/r.`);
