// Saves the built app's pages as plain files in site/, for review as a private page.
//
// Next's static export can't run while cacheComponents is on (its exporter stops with
// "PPR cannot be enabled in export mode"), so instead this runs the production build,
// saves each page's HTML and every file it loads, and rewrites their addresses to be
// relative, so the folder works wherever it is hosted. The pages still hydrate: their
// scripts and the data React needs are all in the saved files.
//
// npm run site:snapshot   (runs next build first)
import { spawn } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "site");
const port = 4400;
const origin = `http://127.0.0.1:${port}`;

// The pages to save, by address: every component with a page (app/components/pages.ts), each
// written as <name>.html at the top of site/. --first <name> makes the index frame that one.
// A name may be bare (button) or quoted ("button-group").
const pageNames = [
  ...(/export const pages[^{]*\{([^}]*)\}/.exec(readFileSync(join(root, "app/components/pages.ts"), "utf8"))?.[1] ?? "").matchAll(/^\s*"?([\w-]+)"?:/gm),
].map((m) => m[1]);
if (!pageNames.length) throw new Error("Can't read the pages from app/components/pages.ts.");
const asked = process.argv[process.argv.indexOf("--first") + 1];
if (process.argv.includes("--first") && !pageNames.includes(asked)) throw new Error(`No page named ${asked}; there are ${pageNames.join(", ")}.`);
const ordered = process.argv.includes("--first") ? [asked, ...pageNames.filter((n) => n !== asked)] : pageNames;
const pages = Object.fromEntries(ordered.map((name) => [name, `/components/${name}`]));
// Plain files the pages link to, saved as they are: the library still holds the foundations.
const files = ["/library.html"];
// Links between saved pages point at the saved files instead of the app's addresses.
const links = [...Object.entries(pages).map(([name, address]) => [address, `${name}.html`]), ...files.map((f) => [f, f.slice(1)])];

// Something already answering here would be saved instead of this build.
try {
  await fetch(origin);
  throw new Error(`Port ${port} is already in use; stop whatever is running there first.`);
} catch (error) {
  if (error instanceof Error && error.message.startsWith("Port")) throw error;
}

const server = spawn(process.execPath, [join(root, "node_modules/next/dist/bin/next"), "start", "-p", String(port)], { cwd: root, stdio: "ignore" });
const stop = () => server.kill();
process.on("exit", stop);

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; ; i++) {
  try {
    if ((await fetch(origin)).ok) break;
  } catch {}
  if (i > 100) throw new Error("next start didn't answer");
  await wait(200);
}

// Emptied rather than removed: on Windows a folder something has open can't be deleted.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) rmSync(join(out, entry), { recursive: true, force: true });

// Every address under /_next/ the text mentions, in HTML, scripts or styles.
const assetPattern = /\/_next\/static\/[^"'\\\s)?#]+/g;
// Saved under assets/_next/: a private page can't hold a top-level folder whose name starts
// with _, and Next finds its own files by looking for /_next/ in its script's address.
const folder = "assets/_next";
const saved = new Map();

async function save(path) {
  if (saved.has(path)) return;
  saved.set(path, true);
  const res = await fetch(origin + path);
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  const local = path.replace("/_next/", `/${folder}/`);
  const file = join(out, local.slice(1));
  mkdirSync(dirname(file), { recursive: true });
  if (/\.(css|js)$/.test(path)) {
    let text = await res.text();
    const found = [...new Set(text.match(assetPattern) ?? [])];
    for (const asset of found) await save(asset);
    // A stylesheet's addresses resolve from the stylesheet itself (fonts, in ../media).
    text = text.replaceAll("/_next/static/", `${posix.relative(posix.dirname(local), `/${folder}/static`)}/`);
    // React's decoder writes U+FFFD in its strings, which a private page refuses as text;
    // the escape is the same character to JavaScript.
    if (path.endsWith(".js")) text = text.replaceAll("�", "\\uFFFD");
    writeFileSync(file, text);
  } else {
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
}

/*
 * Turbopack finds a chunk's script by matching its address, character for character,
 * against the tags in the page and the chunk lists in React's data, and builds addresses
 * from a base (/_next/ unless told otherwise). Anything that doesn't match is loaded again
 * and never counted as arrived, so the page waits forever. So every address takes one
 * form, relative to the page, which sits at the top of the folder: tags, data and base.
 */
// Next's router resolves links against the site's root, where the saved files aren't, so a
// click on a link to another saved file is handed to the browser, which finds it beside this one.
const boot =
  `self.TURBOPACK_CHUNK_BASE_PATH="${folder}/";` +
  `document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey)return;` +
  `var h=a.getAttribute("href");if(!h||h.charAt(0)==="#"||/^[a-z]+:/i.test(h))return;e.preventDefault();e.stopImmediatePropagation();location.href=a.href},true)`;

for (const [name, address] of Object.entries(pages)) {
  const res = await fetch(origin + address);
  if (!res.ok) throw new Error(`${address}: ${res.status}`);
  let html = await res.text();
  for (const asset of new Set(html.match(assetPattern) ?? [])) await save(asset);
  html = html.replaceAll("/_next/static/", `${folder}/static/`);
  // In tags and in React's data alike, so a link works however Next follows it.
  for (const [from, to] of links) html = html.replace(new RegExp(`(["'])${from.replaceAll(".", "\\.")}(?=[#"'\\\\])`, "g"), `$1${to}`);
  html = html.replace("<head>", `<head><script>${boot}</script>`);
  if (!html.includes("TURBOPACK_CHUNK_BASE_PATH")) throw new Error(`${address}: no <head> to start in`);
  writeFileSync(join(out, `${name}.html`), html);
}

for (const path of files) {
  const res = await fetch(origin + path);
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  let body = Buffer.from(await res.arrayBuffer());
  // The library is written as a fragment for a private page's main page, which gets wrapped.
  // Served as an extra file it isn't, so it gets the document start it would otherwise lack.
  if (path.endsWith(".html") && !/^\s*<!doctype/i.test(body.toString("utf8"))) {
    body = Buffer.concat([Buffer.from(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n`), body]);
  }
  writeFileSync(join(out, path.slice(1)), body);
}

/*
 * The private page's own page. The service wraps that one in a starter document of its own
 * (white, black text), and a Next page is a whole document, so it can't go there: React
 * would find its document nested inside another. Extra HTML files are served as they are,
 * so this page only frames the first of them, at full size, on the system's canvas.
 */
const first = Object.keys(pages)[0];
writeFileSync(
  join(out, "index.html"),
  `<title>Component Page</title>
<style>
:root, :root > body { margin: 0; height: 100%; background: #0b0b0d; color-scheme: dark; }
iframe { display: block; width: 100%; height: 100dvh; border: 0; }
</style>
<iframe src="${first}.html" title="The ${first} page"></iframe>
`,
);

stop();
console.log(`Saved ${Object.keys(pages).length} page(s) and ${saved.size} files to site/, with index.html framing ${first}.html.`);
process.exit(0);
