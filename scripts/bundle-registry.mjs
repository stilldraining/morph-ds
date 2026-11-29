// Puts the built registry inside the morph-ds package (cli/registry/), so the command carries the
// version of the system it was built with: `npx morph-ds add button` and `npx morph-ds mcp` work
// with no registry named, and the command and the components it adds can't drift apart. The
// registry's items and catalogue (public/r) and the recipes' guides (public/recipes), laid out as
// a host serves them, so the catalogue's paths to the recipes hold. The last step of
// npm run registry:build; registry:test proves the copy is the registry as built. Generated, so
// git ignores it; npm packs it, as package.json's "files" names it.
import { cpSync, existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const base = join(import.meta.dirname, "..");
const to = join(base, "cli/registry");

// What ships is LF only. The registry carries each file's code as text, so a checkout with
// Windows line ends (core.autocrlf, which .gitattributes overrides) would put CRLF into every
// project that installs it; nothing else would notice, since the code still runs.
const shipped = ["r", "recipes", "guides"].flatMap((folder) =>
  existsSync(join(base, "public", folder)) ? readdirSync(join(base, "public", folder), { recursive: true }).map((f) => `public/${folder}/${String(f).replaceAll("\\", "/")}`) : [],
);
const crlf = shipped.filter((f) => /\.(json|md)$/.test(f) && /\r|\\r\\n/.test(readFileSync(join(base, f), "utf8")));
if (crlf.length) {
  console.error(
    `${crlf.length} built file${crlf.length === 1 ? "" : "s"} carry Windows line ends (CRLF), which would ship to projects:\n  ${crlf.slice(0, 10).join("\n  ")}${crlf.length > 10 ? "\n  …" : ""}\n` +
      "The checkout's files are CRLF: make them LF (.gitattributes asks for LF; `git add --renormalize .` then a fresh checkout, or convert them), then run npm run registry:build again.",
  );
  process.exit(1);
}
rmSync(to, { recursive: true, force: true });
for (const folder of ["r", "recipes"]) {
  const from = join(base, "public", folder);
  if (!existsSync(from)) throw new Error(`No ${from}: run npm run guides:build and npm run registry:build first.`);
  cpSync(from, join(to, folder), { recursive: true });
}
console.log("The registry is in the morph-ds package (cli/registry), as built.");
