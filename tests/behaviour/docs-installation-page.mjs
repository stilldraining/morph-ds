// The docs' Installation page (/docs/installation): its steps in the component pages' style, its
// facts the same as the rest of the site's (the Button's files as its own page lists them), its
// Markdown the same page, and phones. Each run is a function that runs in the page with `t`, the
// helpers in scripts/test-behaviour.mjs.
const path = "/docs/installation";

const cases = [
  {
    name: "the sidebar: Installation current, second in Docs, with this page's sections",
    path,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Docs"]');
      const docs = t.qa('a[href^="/docs"]', nav).map((a) => a.getAttribute("href"));
      t.check("Introduction, then Installation", docs[0] === "/docs" && docs[1] === "/docs/installation", docs);
      t.check("Installation is the current page", t.q("a[aria-current=page]", nav)?.textContent === "Installation");
      const listed = t.qa('a[href^="#"]', nav).map((a) => a.getAttribute("href").slice(1));
      const onPage = t.qa("article section[id]").map((s) => s.id);
      t.check("its sections, in order", listed.join() === onPage.join() && onPage.length === 6, { listed, onPage });
    },
  },
  {
    name: "the steps: four, numbered in the margin, titles on the headings' edge",
    path,
    run: async (t) => {
      const steps = t.qa("#add ol > li");
      t.check("four steps", steps.length === 4, steps.length);
      const heading = t.rect(t.q("#add h2")).left;
      const titles = steps.map((s) => t.rect(t.q("h3", s)).left);
      t.check("each title starts where the heading does", titles.every((x) => t.near(x, heading)), { heading, titles });
      t.check("the first runs morph-ds for MotionRoot and the Button", t.q("pre", steps[0])?.textContent.includes("morph-ds add motion-root button"), t.q("pre", steps[0])?.textContent);
      t.check("the second shows the theme's import, after Tailwind's", /@import "tailwindcss";\s*@import "\.\/morph-ds\.css";/.test(t.q("pre", steps[1])?.textContent ?? ""));
      t.check("the third wraps the app in MotionRoot", /<MotionRoot>\{children\}<\/MotionRoot>/.test(t.q("pre", steps[2])?.textContent ?? ""));
      t.check("the fourth uses the Button", t.q("pre", steps[3])?.textContent.includes("<Button>"));
    },
  },
  {
    name: "what lands: the Button's files and packages are the ones its registry item installs",
    path,
    run: async (t) => {
      const shown = t.qa("#what-lands ul code").map((c) => c.textContent);
      // The registry item morph-ds installs from, and the items it pulls in by name.
      const item = async (name) => (await fetch(`/r/${name}.json`)).json();
      const button = await item("button");
      const pulled = await Promise.all((button.registryDependencies ?? []).filter((d) => !d.endsWith("/theme")).map((d) => item(d.split("/").pop())));
      const files = [button, ...pulled].flatMap((i) => i.files.map((f) => f.path)).filter((p) => !p.endsWith(".md"));
      const packages = [button, ...pulled].flatMap((i) => i.dependencies ?? []);
      t.check("the Button's file and the files of the items it pulls in", files.every((f) => shown.includes(f)), { files, shown });
      t.check("and their packages, pinned", packages.length > 0 && packages.every((p) => shown.includes(p) && /@\d+\.\d+\.\d+$/.test(p)), { packages, shown });
    },
  },
  {
    name: "structure: three requirement cards in a row, a table of project shapes, the Button's files and packages in two cards",
    path,
    run: async (t) => {
      const needs = t.qa("#requirements .grid > *");
      t.check("three cards, one row", needs.length === 3 && new Set(needs.map((c) => Math.round(t.rect(c).top))).size === 1, needs.map((c) => t.rect(c).top));
      const shapes = t.qa("#what-lands tbody tr th").map((h) => h.textContent);
      t.check("four project shapes", shapes.join() === "components.json with aliases,No components.json,JavaScript,Monorepo", shapes);
      const groups = t.qa("#what-lands .grid > *").map((c) => t.q("h3", c)?.textContent);
      t.check("Files and Packages, pinned, side by side", groups.join() === "Files,Packages, pinned" && new Set(t.qa("#what-lands .grid > *").map((c) => Math.round(t.rect(c).top))).size === 1, groups);
      const flags = t.qa("#agents-md tbody tr th").map((h) => h.textContent);
      t.check("the flags as a table: none, --agents-md, --no-agents-md", flags.join() === "None,--agents-md,--no-agents-md", flags);
      t.check("the flags in Code lozenges", t.qa("#agents-md tbody th code").length === 2);
    },
  },
  {
    name: "the note for AI tools is morph-ds's own block, and its flags are named",
    path,
    run: async (t) => {
      const note = t.q("#agents-md pre")?.textContent ?? "";
      t.check("the block morph-ds writes, start to end", note.startsWith("<!-- morph-ds:start") && note.trim().endsWith("<!-- morph-ds:end -->"), note.slice(0, 60));
      t.check("it sends agents to the check", note.includes("morph-ds check"));
      const text = t.q("#agents-md").textContent;
      t.check("--agents-md and --no-agents-md", text.includes("--agents-md") && text.includes("--no-agents-md"));
    },
  },
  {
    name: "theming shows the brand family whole, as the stylesheet sets it",
    path,
    run: async (t) => {
      const css = t.q("#theming pre")?.textContent ?? "";
      const names = [...css.matchAll(/--(brand[a-z-]*):/g)].map((m) => m[1]);
      t.check("six brand tokens", names.join() === "brand,brand-hover,brand-pressed,brand-subtle,brand-subtle-hover,brand-subtle-pressed", names);
      t.check("each one a token the page's own stylesheet has", names.every((n) => getComputedStyle(document.documentElement).getPropertyValue(`--${n}`).trim() !== ""), names);
    },
  },
  {
    name: "Markdown: View as Markdown serves the page, steps and code included",
    path,
    run: async (t) => {
      const res = await fetch("/docs/md/installation.md");
      const md = await res.text();
      t.check("served as Markdown", res.ok && /^text\/markdown/.test(res.headers.get("content-type") ?? ""), res.status);
      const headings = t.qa("article h2").map((h) => h.textContent);
      t.check("every heading", headings.every((h) => md.includes(`\n## ${h}\n`)), headings);
      t.check("the four steps, numbered, with their code", ["1. **Add MotionRoot", "2. **Keep", "3. **Wrap", "4. **Use"].every((s) => md.includes(s)) && md.includes("npx morph-ds add motion-root button") && md.includes('```tsx title="app/layout.tsx"'));
    },
  },
  {
    name: "Introduction's Installation card now links here",
    path: "/docs",
    run: async (t) => {
      t.check("a link card to /docs/installation", !!t.q('#next-steps a[href="/docs/installation"]'));
      t.check("an unknown docs page is the 404 page", (await fetch("/docs/no-such-page")).status === 404 || (await (await fetch("/docs/no-such-page")).text()).includes("noindex"));
    },
  },
  {
    name: "phones: nothing scrolls sideways; code scrolls inside its block",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
      const blocks = t.qa("article pre");
      t.check("every code block fits the screen", blocks.every((p) => t.rect(p).right <= innerWidth), blocks.map((p) => Math.round(t.rect(p).right)));
    },
  },
];

export default cases;
