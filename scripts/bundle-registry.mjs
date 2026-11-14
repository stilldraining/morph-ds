// Puts the built registry inside the morph-ds package (cli/registry/), so the command carries the
// version of the system it was built with: `npx morph-ds add button` and `npx morph-ds mcp` work
// with no registry named, and the command and the components it adds can't drift apart. The
// registry's items and catalogue (public/r) and the recipes' guides (public/recipes), laid out as
// a host serves them, so the catalogue's paths to the recipes hold. The last step of
// npm run registry:build; registry:test proves the copy is the registry as built. Generated, so
// git ignores it; npm packs it, as package.json's "files" names it.
import { cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const base = join(import.meta.dirname, "..");
const to = join(base, "cli/registry");
rmSync(to, { recursive: true, force: true });
for (const folder of ["r", "recipes"]) {
  const from = join(base, "public", folder);
  if (!existsSync(from)) throw new Error(`No ${from}: run npm run guides:build and npm run registry:build first.`);
  cpSync(from, join(to, folder), { recursive: true });
}
console.log("The registry is in the morph-ds package (cli/registry), as built.");
