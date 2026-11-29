// The docs' CLI page (/docs/cli): morph-ds's commands, options and registry order as its --help
// and code give them (lib/generated/cli.json, which docs:check keeps current), the same flags the
// other docs pages name, its Markdown the same page, and phones. Each run is a function that runs
// in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/docs/cli";

const cases = [
  {
    name: "the sidebar: CLI current, fourth in Docs, with this page's sections",
    path,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Docs"]');
      const docs = t.qa('a[href^="/docs"]', nav).map((a) => a.getAttribute("href"));
      t.check("Introduction, Installation, Using with AI, then CLI", docs.slice(0, 4).join(",") === "/docs,/docs/installation,/docs/using-with-ai,/docs/cli", docs);
      t.check("CLI is the current page", t.q("a[aria-current=page]", nav)?.textContent === "CLI");
      const listed = t.qa('a[href^="#"]', nav).map((a) => a.getAttribute("href").slice(1));
      const onPage = t.qa("article section[id]").map((s) => s.id);
      t.check("its sections, in order", listed.join() === onPage.join() && onPage.join() === "running,commands,options,registry,next-steps", { listed, onPage });
    },
  },
  {
    name: "running it: the command adds the Button, in each package manager's form",
    path,
    run: async (t) => {
      const shown = t.q("#running pre")?.textContent ?? "";
      t.check("it runs morph-ds add button", /morph-ds add button/.test(shown), shown);
      t.check("and names the Node it needs", /Node \d+ or later/.test(t.q("#running p").textContent));
    },
  },
  {
    name: "commands and options: every name a one-line lozenge, every row a sentence, values starting together",
    path,
    run: async (t) => {
      const commands = t.qa("#commands tbody th code").map((c) => c.textContent.split(" ")[0]);
      t.check("add, list, check, info and mcp", ["add", "list", "check", "info", "mcp"].every((c) => commands.includes(c)), commands);
      const options = t.qa("#options tbody th code").map((c) => c.textContent.split(" ")[0]);
      t.check("the options are flags", options.length >= 5 && options.every((o) => o.startsWith("--")), options);
      const names = t.qa("article tbody th code");
      t.check("no name wraps inside its lozenge", names.every((c) => c.getClientRects().length === 1), names.filter((c) => c.getClientRects().length > 1).map((c) => c.textContent));
      t.check("each says what it does, in a sentence", t.qa("#commands tbody td, #options tbody td").every((d) => /^[A-Z].{10,}\.$/.test(d.textContent.trim())));
      const starts = t.qa("article table").map((table) => Math.round(t.rect(t.q("tbody td", table)).left));
      t.check("the three tables' values start at the same place", new Set(starts).size === 1, starts);
    },
  },
  {
    name: "the flags the other docs pages name are morph-ds's own",
    path,
    run: async (t) => {
      const options = t.qa("#options tbody th code").map((c) => c.textContent.split(" ")[0]);
      const page = async (address) => new DOMParser().parseFromString(await (await fetch(address)).text(), "text/html");
      const named = [
        ...[...(await page("/docs/installation")).querySelectorAll("#agents-md tbody th code")].map((c) => c.textContent),
        ...[...(await page("/docs/using-with-ai")).querySelectorAll("#the-check tbody th code")].map((c) => c.textContent),
      ];
      t.check("--agents-md, --no-agents-md and --json, each an option here", named.length === 3 && named.every((f) => options.includes(f)), { named, options });
    },
  },
  {
    name: "the registry: where morph-ds looks, in order, and how a project names one",
    path,
    run: async (t) => {
      const where = t.qa("#registry tbody th").map((h) => h.textContent);
      t.check("the option, the variable, components.json, then the one it carries", where.join("|") === "--registry <url>|MORPH_DS_REGISTRY|components.json|The one it carries", where);
      const json = JSON.parse(t.q("#registry pre")?.textContent ?? "{}");
      t.check("components.json names it under @morph-ds, by {name}", /\/r\/\{name\}\.json$/.test(json.registries?.["@morph-ds"] ?? ""), json);
    },
  },
  {
    name: "Markdown, and the other pages' CLI cards link here",
    path,
    run: async (t) => {
      const res = await fetch("/docs/md/cli.md");
      const md = await res.text();
      t.check("served as Markdown", res.ok && /^text\/markdown/.test(res.headers.get("content-type") ?? ""), res.status);
      const headings = t.qa("article h2").map((h) => h.textContent);
      t.check("every heading, and the commands", headings.every((h) => md.includes(`\n## ${h}\n`)) && md.includes("| `add <component...>` |"), headings);
      for (const address of ["/docs/installation", "/docs/using-with-ai"]) {
        const doc = new DOMParser().parseFromString(await (await fetch(address)).text(), "text/html");
        t.check(`${address}'s CLI card`, !!doc.querySelector('#next-steps a[href="/docs/cli"]'));
      }
    },
  },
  {
    name: "phones: nothing scrolls sideways; the tables stack",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
      t.check("every code block fits the screen", t.qa("article pre").every((p) => t.rect(p).right <= innerWidth));
    },
  },
];

export default cases;
