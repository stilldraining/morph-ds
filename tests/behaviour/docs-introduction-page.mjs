// The docs' Introduction (/docs): the Docs group above Components in the one sidebar, the
// counts it states read from the source, its Markdown the same page, its AI menu, and the
// sidebar staying put on the way to a component page. Each run is a function that runs in
// the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/docs";

const cases = [
  {
    name: "the root opens Introduction",
    path,
    run: async (t) => {
      const res = await fetch("/");
      t.check("/ ends at /docs", res.ok && new URL(res.url).pathname === "/docs" && res.redirected, res.url);
    },
  },
  {
    name: "the sidebar: Docs above Components, Introduction current, with this page's sections",
    path,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Docs"]');
      const labels = t.qa("[role=group]", nav).map((g) => document.getElementById(g.getAttribute("aria-labelledby") ?? "")?.textContent);
      t.check("two groups, Docs then Components", labels.join(",") === "Docs,Components", labels);
      const current = t.q("a[aria-current=page]", nav);
      t.check("Introduction is the current page, at /docs", current?.textContent === "Introduction" && current.getAttribute("href") === "/docs", current?.outerHTML.slice(0, 80));
      const listed = t.qa('a[href^="#"]', nav).map((a) => [a.getAttribute("href").slice(1), a.textContent]);
      const onPage = t.qa("article section[id]").map((s) => [s.id, t.q("h2", s).textContent]);
      t.check("it lists the page's sections, by their headings", JSON.stringify(listed) === JSON.stringify(onPage) && onPage.length === 5, { listed, onPage });
    },
  },
  {
    name: "the counts it states are the real ones",
    path,
    run: async (t) => {
      const text = t.q("article").textContent;
      const components = t.qa('nav[aria-label="Docs"] a[href^="/components/"]').length;
      t.check("as many components as the sidebar lists", text.includes(`lives in code: ${components} React components`) && text.includes(`All ${components}, starting`), components);
      const llms = await (await fetch("/llms.txt")).text();
      const rules = (llms.split("## Rules for agents editing these components")[1].split("\nAlso:")[0].match(/^\d+\. /gm) ?? []).length;
      t.check("as many rules as llms.txt lists", rules > 0 && text.includes(`The system has ${rules} rules`), rules);
    },
  },
  {
    name: "the AI menu: Copy page copies its Markdown, which View as Markdown serves",
    path,
    run: async (t) => {
      await t.click(t.byText("button", "Copy page"));
      // The clipboard writes Windows line ends on Windows; the text is the same.
      const copied = (await navigator.clipboard.readText().catch(() => "")).replace(/\r\n/g, "\n");
      t.check("Copy page copies the page as Markdown", copied.startsWith("# Introduction\n") && copied.includes("## The box and the menu"), copied.slice(0, 60));
      t.check("and says so in a toast", !!(await t.until(() => t.qa("[data-toast]").find((e) => e.textContent.includes("Page copied")), 1500)));
      const chevron = t.q('[aria-label="More ways to hand this to an AI"]');
      await t.click(chevron);
      await t.wait(300);
      const items = t.qa("[role=menuitem]").map((i) => i.textContent.trim());
      t.check("Copy page, View as Markdown, Connect over MCP", ["Copy page", "View as Markdown", "Connect over MCP"].every((n, i) => items[i]?.startsWith(n)), items);
      const link = t.byText("[role=menuitem]", "View as Markdown");
      t.check("View as Markdown is a link, in a new tab", link?.tagName === "A" && link.getAttribute("href") === "/docs/md/introduction.md" && link.target === "_blank", link?.outerHTML.slice(0, 120));
      const res = await fetch("/docs/md/introduction.md");
      const served = await res.text();
      t.check("it serves the same Markdown", res.ok && /^text\/markdown/.test(res.headers.get("content-type") ?? "") && served === copied, res.headers.get("content-type"));
      const headings = t.qa("article h2").map((h) => h.textContent);
      t.check("with every heading on the page", headings.every((h) => served.includes(`\n## ${h}\n`)), headings);
      t.check("and no Markdown name for a page that isn't one", (await fetch("/docs/md/nope.md")).status === 404);
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("Esc closes the menu, focus back on its button", !t.q("[role=menu]") && document.activeElement === chevron, t.active());
    },
  },
  {
    name: "one left edge: breadcrumb, title, text, table and cards",
    path,
    run: async (t) => {
      const article = t.q("article");
      const edges = {
        breadcrumb: t.rect(t.q('nav[aria-label="Breadcrumb"]', article)).left,
        title: t.rect(t.q("h1", article)).left,
        text: t.rect(t.q("section[id] p", article)).left,
        table: t.rect(t.q("table", article)).left,
        cards: t.rect(t.q("#next-steps .grid", article)).left,
      };
      t.check("all start at the title's edge", Object.values(edges).every((x) => t.near(x, edges.title)), edges);
      // Code lozenges on stacked lines would touch (the Code guide): a paragraph has one at most.
      const most = Math.max(...t.qa("article p").map((p) => t.qa("code", p).length));
      t.check("no paragraph with two code lozenges", most <= 1, most);
    },
  },
  {
    name: "the sidebar stays put on the way to a component page",
    path,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Docs"]');
      t.check("the Components card links to the Button", !!t.q('#next-steps a[href="/components/button"]'));
      // Through the sidebar, whose links move within the app (a card's is a plain link, a full load).
      await t.click(t.q('a[href="/components/button"]', nav));
      await t.until(() => t.q("h1")?.textContent === "Button", 4000);
      t.check("the Button page opened", t.q("h1")?.textContent === "Button" && location.pathname === "/components/button");
      t.check("in the same sidebar", nav.isConnected && t.q('nav[aria-label="Docs"]') === nav);
      const current = t.q("a[aria-current=page]", nav);
      t.check("now marking the Button, with Introduction's sections gone", current?.textContent === "Button" && !t.qa('a[href="#box-and-menu"]', nav).length, current?.textContent);
    },
  },
  {
    name: "phones: the table stacks and nothing scrolls sideways",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const table = t.q("article table");
      // Stacked, the header row is for screen readers only, and each value carries its column's name.
      const values = t.qa("tbody tr", table).length * (t.qa("thead th", table).length - 1);
      t.check("the header row is read, not seen; each value is labelled", t.rect(t.q("thead", table)).height <= 1 && t.qa("tbody [data-stacked=label]", table).length === values, values);
      t.check("the table fits", t.rect(table).right <= innerWidth - 16, t.rect(table).right);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
  {
    name: "the header: Copy page at the title's end, level with it, at the page's right edge",
    path,
    run: async (t) => {
      const article = t.q("article");
      const title = t.rect(t.q("h1", article));
      const handoff = t.rect(t.q('[aria-label="Hand this to an AI"]', article));
      const right = t.rect(t.q("#next-steps .grid", article)).right;
      t.check("on the title's row", handoff.top < title.bottom && handoff.bottom > title.top, [handoff, title]);
      t.check("ending where the content ends", t.near(handoff.right, right), [handoff.right, right]);
    },
  },
  {
    name: "wide: Built on and What it promises are one row of five cards each; the promises have icons",
    path,
    width: 1440,
    height: 900,
    run: async (t) => {
      const built = t.qa("#what-it-is .grid > *");
      const promises = t.qa("#guarantees .grid > *");
      const rows = (cards) => new Set(cards.map((c) => Math.round(t.rect(c).top))).size;
      t.check("five of each", built.length === 5 && promises.length === 5, [built.length, promises.length]);
      t.check("one row of five each", rows(built) === 1 && rows(promises) === 1, [rows(built), rows(promises)]);
      t.check("an icon on every promise, none on what it's built on", promises.every((c) => t.q("svg", c)) && built.every((c) => !t.q("svg", c)));
      t.check("cards in a row are the same height", [built, promises].every((r) => new Set(r.map((c) => Math.round(t.rect(c).height))).size === 1));
    },
  },
  {
    name: "at 1280px the five cards are three, then two",
    path,
    run: async (t) => {
      // How many cards share each row, top to bottom, at the current width.
      const perRow = (selector) => {
        const tops = new Map();
        for (const c of t.qa(`${selector} .grid > *`)) {
          const top = Math.round(t.rect(c).top);
          tops.set(top, (tops.get(top) ?? 0) + 1);
        }
        return [...tops.keys()].sort((a, b) => a - b).map((k) => tops.get(k)).join();
      };
      const seen = ["#what-it-is", "#guarantees"].map(perRow);
      t.check("1280 wide: three, then two", seen.every((r) => r === "3,2"), seen);
    },
  },
  {
    name: "at 900px the five cards are two to a row",
    path,
    width: 900,
    height: 900,
    run: async (t) => {
      const tops = (selector) => t.qa(`${selector} .grid > *`).map((c) => Math.round(t.rect(c).top));
      const seen = ["#what-it-is", "#guarantees"].map((s) => tops(s));
      t.check("rows of two, two and one", seen.every((r) => r[0] === r[1] && r[2] === r[3] && r[1] < r[2] && r[3] < r[4]), seen);
    },
  },
  {
    name: "phones: the five cards stack, one to a row",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const tops = (selector) => t.qa(`${selector} .grid > *`).map((c) => Math.round(t.rect(c).top));
      const seen = ["#what-it-is", "#guarantees"].map((s) => tops(s));
      t.check("each card below the last", seen.every((r) => r.every((top, i) => i === 0 || top > r[i - 1])), seen);
    },
  },
];

export default cases;
