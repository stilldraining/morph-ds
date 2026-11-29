// The docs' Using with AI page (/docs/using-with-ai): its facts the same as what the site and
// morph-ds serve (the guides' headings, the MCP setup the AI menu copies, the addresses it names),
// its agent tests consistent, its Markdown the same page, and phones. Each run is a function that
// runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/docs/using-with-ai";

const cases = [
  {
    name: "the sidebar: Using with AI current, third in Docs, with this page's sections",
    path,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Docs"]');
      const docs = t.qa('a[href^="/docs"]', nav).map((a) => a.getAttribute("href"));
      t.check("Introduction, Installation, then Using with AI", docs.slice(0, 3).join(",") === "/docs,/docs/installation,/docs/using-with-ai", docs);
      t.check("Using with AI is the current page", t.q("a[aria-current=page]", nav)?.textContent === "Using with AI");
      const listed = t.qa('a[href^="#"]', nav).map((a) => a.getAttribute("href").slice(1));
      const onPage = t.qa("article section[id]").map((s) => s.id);
      t.check("its sections, in order", listed.join() === onPage.join() && onPage.length === 7, { listed, onPage });
    },
  },
  {
    name: "how it works: four cards, two by two at this width, each an icon and a link to its section",
    path,
    run: async (t) => {
      const cards = t.qa("#how-it-works .grid > *");
      const tops = cards.map((c) => Math.round(t.rect(c).top));
      t.check("four cards", cards.length === 4, cards.length);
      t.check("two rows of two", tops[0] === tops[1] && tops[2] === tops[3] && tops[1] < tops[2], tops);
      t.check("each with its icon", cards.every((c) => t.q("svg", c)));
      const to = cards.map((c) => c.getAttribute("href"));
      const sections = t.qa("article section[id]").map((s) => "#" + s.id);
      t.check("each links to the section after, in order", to.join() === sections.slice(1, 5).join(), { to, sections });
    },
  },
  {
    name: "the agent tests: each set-up out of the same runs, the note's the best, and only it in the accent",
    path,
    run: async (t) => {
      const list = t.q("#the-note ul[aria-label]");
      const label = list?.getAttribute("aria-label") ?? "";
      t.check("the results are named for a screen reader", /^Agent tests, \d{4}-\d{2}-\d{2}: runs that came out right$/.test(label), label);
      const items = list ? t.qa("li", list) : [];
      const rows = items.map((i) => [t.q("p:last-child", i).textContent, /(\d+) of (\d+)/.exec(t.q("p", i).textContent)?.slice(1).map(Number)]);
      t.check("three set-ups", rows.length === 3 && rows.every(([, n]) => n), rows);
      t.check("side by side", new Set(items.map((i) => Math.round(t.rect(i).top))).size === 1);
      const totals = new Set(rows.map(([, n]) => n[1]));
      t.check("all out of the same number of runs", totals.size === 1, [...totals]);
      t.check("each set-up does at least as well as the one before, and the note is right every time", rows.every(([, n], i) => i === 0 || n[0] >= rows[i - 1][1][0]) && rows[2][1][0] === rows[2][1][1], rows);
      const colours = items.map((i) => getComputedStyle(t.q("p", i)).color);
      t.check("only the best count in the accent", colours[2] !== colours[0] && colours[0] === colours[1], colours);
      // The sentence spells small counts out, as prose does.
      const small = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
      const number = (w) => (small.includes(w) ? small.indexOf(w) : Number(w));
      const [models, jobs, each] = (/(\w+) Claude models did the same (\w+) jobs (\w+) times each/.exec(t.q("#the-note").textContent) ?? []).slice(1).map(number);
      t.check("the sentence's counts multiply to the runs", models * jobs * each === [...totals][0], { models, jobs, each, total: [...totals][0] });
    },
  },
  {
    name: "the guides: the sections listed are the headings every guide has",
    path,
    run: async (t) => {
      const shown = t.qa("#the-guides ul code").map((c) => c.textContent);
      const guide = await (await fetch("/guides/button.md")).text();
      const headings = [...guide.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
      t.check("the Button's guide has these headings, in this order", shown.length >= 8 && shown.join("|") === headings.join("|"), { shown, headings });
    },
  },
  {
    name: "the check: its command, then its two answers",
    path,
    run: async (t) => {
      t.check("the command", t.q("#the-check pre")?.textContent.trim() === "npx morph-ds check", t.q("#the-check pre")?.textContent);
      const flags = t.qa("#the-check tbody th").map((h) => h.textContent);
      t.check("no flag, then --json", flags.join() === "None,--json", flags);
    },
  },
  {
    name: "the MCP server: its setup is what the AI menu copies, and its five tools are listed",
    path,
    run: async (t) => {
      const shown = t.qa("#mcp pre")[0]?.textContent.trim();
      await t.click(t.q('[aria-label="More ways to hand this to an AI"]'));
      await t.wait(300);
      await t.click(t.byText("[role=menuitem]", "Connect over MCP"));
      const copied = (await navigator.clipboard.readText().catch(() => "")).replace(/\r\n/g, "\n").trim();
      t.check("the .mcp.json on the page is the setup Connect over MCP copies", !!shown && shown === copied, { shown: shown?.slice(0, 40), copied: copied.slice(0, 40) });
      const tools = t.qa("#mcp tbody th").map((h) => h.textContent);
      t.check("five tools", tools.join() === "find_components,get_guides,add_command,check,project_info", tools);
      t.check("each says what it does, in a sentence", t.qa("#mcp tbody td").every((d) => d.textContent.trim().length > 20 && d.textContent.trim().endsWith(".")));
    },
  },
  {
    name: "on this site: each address it names is served; the page's Markdown is the page",
    path,
    run: async (t) => {
      const named = t.qa("#on-this-site tbody th code").map((c) => c.textContent);
      t.check("three addresses", named.join() === "/llms.txt,/guides/<name>.md,/docs/md/<page>.md", named);
      const llms = await (await fetch("/llms.txt")).text();
      t.check("/llms.txt is served, listing the guides", llms.includes("/guides/button.md"));
      const rules = /(\d+) rules/.exec(t.q("#on-this-site").textContent)?.[1];
      t.check("its rule count is llms.txt's", !!rules && new RegExp(`^${rules}\\. `, "m").test(llms) && !new RegExp(`^${Number(rules) + 1}\\. `, "m").test(llms), rules);
      const served = await Promise.all(["/guides/button.md", "/docs/md/using-with-ai.md"].map(async (a) => (await fetch(a)).ok));
      t.check("a guide and a docs page, at those addresses", served.every(Boolean), served);
      const md = await (await fetch("/docs/md/using-with-ai.md")).text();
      const headings = t.qa("article h2").map((h) => h.textContent);
      t.check("the Markdown has every heading", headings.every((h) => md.includes(`\n## ${h}\n`)), headings);
      t.check("and the MCP setup, its tools and the agent tests", md.includes('```json title=".mcp.json"') && md.includes("`find_components`") && /\*\*(\d+) of \1\*\*: The guides and the note/.test(md));
    },
  },
  {
    name: "Introduction's and Installation's Using with AI cards link here",
    path: "/docs/installation",
    run: async (t) => {
      t.check("Installation's card", !!t.q('#next-steps a[href="/docs/using-with-ai"]'));
      const intro = new DOMParser().parseFromString(await (await fetch("/docs")).text(), "text/html");
      t.check("Introduction's card", !!intro.querySelector('#next-steps a[href="/docs/using-with-ai"]'));
    },
  },
  {
    name: "phones: nothing scrolls sideways; code scrolls inside its block; cards and results stack",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
      t.check("every code block fits the screen", t.qa("article pre").every((p) => t.rect(p).right <= innerWidth));
      const stacked = (els) => els.map((c) => Math.round(t.rect(c).top)).every((top, i, all) => i === 0 || top > all[i - 1]);
      t.check("the four cards stack", stacked(t.qa("#how-it-works .grid > *")));
      t.check("the three results stack", stacked(t.qa("#the-note li")));
    },
  },
];

export default cases;
