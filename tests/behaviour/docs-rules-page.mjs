// The docs' Rules page (/docs/rules): every rule in llms.txt once, in order across its sections,
// each with a line that breaks it and what morph-ds's check says (lib/generated/rules.json, which
// docs:build makes by running the check on each line), counts that add up, guides that exist, its
// Markdown the same page, and phones. Each run is a function that runs in the page with `t`, the
// helpers in scripts/test-behaviour.mjs.
const path = "/docs/rules";

const cases = [
  {
    name: "the sidebar: Rules current, fifth in Docs, with this page's sections",
    path,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Docs"]');
      const docs = t.qa('a[href^="/docs"]', nav).map((a) => a.getAttribute("href"));
      t.check("the five Docs pages, Rules last", docs.join(",") === "/docs,/docs/installation,/docs/using-with-ai,/docs/cli,/docs/rules", docs);
      t.check("Rules is the current page", t.q("a[aria-current=page]", nav)?.textContent === "Rules");
      const listed = t.qa('a[href^="#"]', nav).map((a) => a.getAttribute("href").slice(1));
      const onPage = t.qa("article section[id]").map((s) => s.id);
      t.check("its sections, in order", listed.join() === onPage.join() && onPage.join() === "how-they-work,colour,layout,type,motion,components,next-steps", { listed, onPage });
    },
  },
  {
    name: "every rule in llms.txt, once, each with why, a line that breaks it, what the check says and where",
    path,
    run: async (t) => {
      const llms = await (await fetch("/llms.txt")).text();
      const list = llms.split("## Rules for agents editing these components")[1].split("\nAlso:")[0];
      const numbers = [...list.matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]));
      const rules = t.qa("article [id^=rule-]");
      const shown = rules.map((c) => Number(c.id.slice(5))).sort((a, b) => a - b);
      t.check("the same rules as llms.txt, each once", shown.join() === numbers.join(), { shown, numbers });
      t.check("each leads with its number", rules.every((c) => t.q("h3 > span, th > span", c)?.textContent === c.id.slice(5)));
      t.check("each says why", rules.every((c) => t.q("[data-why]", c)?.textContent.length > 30));
      t.check("each shows a line that breaks it, in a lozenge", rules.every((c) => t.q("[data-breaks] code", c)?.textContent.length > 5));
      t.check("and what the check says about it, as a sentence", rules.every((c) => /^[A-Z<].{4,}[.!?]$/.test(t.q("[data-says]", c)?.textContent.trim() ?? "")));
      t.check("and where it's checked", rules.every((c) => /^(Checked in your code|Holds the system's own components)/.test(t.q("[data-where]", c)?.textContent ?? "")));
    },
  },
  {
    name: "the counts add up to the rules",
    path,
    run: async (t) => {
      const rules = t.qa("article [id^=rule-]");
      const where = rules.map((c) => t.q("[data-where]", c).textContent);
      const stats = t.qa("#how-they-work li").map((i) => /(\d+) of (\d+)/.exec(t.q("p", i).textContent).slice(1).map(Number));
      t.check("three counts: the first and last out of every rule, the middle out of the first", stats.length === 3 && stats[0][1] === rules.length && stats[2][1] === rules.length && stats[1][1] === stats[0][0], stats);
      t.check("checked in your code", stats[0][0] === where.filter((n) => n.startsWith("Checked in your code")).length, stats[0]);
      t.check("of those, read with your project's TypeScript", stats[1][0] === where.filter((n) => n.includes("with its TypeScript")).length, stats[1]);
      t.check("the system's own components only", stats[2][0] === where.filter((n) => n.startsWith("Holds the system's own")).length && stats[0][0] + stats[2][0] === rules.length, stats[2]);
    },
  },
  {
    name: "each guide a rule points to exists and has the section it names",
    path,
    run: async (t) => {
      const pointers = t.qa("article [data-guide]").map((p) => p.textContent);
      const named = [...new Set(pointers.flatMap((p) => /^([\w-]+)\.md, Rules$/.exec(p)?.slice(1) ?? []))];
      const guides = await Promise.all(named.map(async (g) => [g, await (await fetch(`/guides/${g}.md`)).text()]));
      t.check("at least the Button's, Kbd's, Card's and Table's", ["button", "kbd", "card", "table"].every((g) => named.includes(g)), named);
      t.check("each has a Rules section", guides.every(([, md]) => /^## Rules$/m.test(md)), named);
      t.check("and the system's own names point to The system around it, which the Button's guide has", pointers.includes("Every guide, The system around it") && /^## The system around it$/m.test(guides.find(([g]) => g === "button")[1]));
    },
  },
  {
    name: "on a laptop: a table a section, a row a rule, every table's columns starting together",
    path,
    run: async (t) => {
      const sections = ["colour", "layout", "type", "motion", "components"];
      t.check("each section is one named table", sections.every((id) => t.qa(`#${id} table`).length === 1 && t.q(`#${id} caption`)?.textContent.startsWith("Rules ")));
      const starts = sections.map((id) => t.qa(`#${id} tbody tr:first-child td`).map((d) => Math.round(t.rect(d).left)).join());
      t.check("the columns start at the same places in every table", new Set(starts).size === 1, starts);
      t.check("no lozenge runs out of its cell", t.qa("article [id^=rule-] td").every((c) => t.qa("code", c).every((k) => t.rect(k).right <= t.rect(c).right + 0.5)));
    },
  },
  {
    name: "Markdown, and the other pages' Rules cards link here",
    path,
    run: async (t) => {
      const res = await fetch("/docs/md/rules.md");
      const md = await res.text();
      t.check("served as Markdown", res.ok && /^text\/markdown/.test(res.headers.get("content-type") ?? ""), res.status);
      const headings = t.qa("article h2").map((h) => h.textContent);
      t.check("every heading", headings.every((h) => md.includes(`\n## ${h}\n`)), headings);
      const llms = await (await fetch("/llms.txt")).text();
      const first = /^1\. (.+)$/m.exec(llms.split("## Rules for agents editing these components")[1])[1];
      t.check("each rule in full, as llms.txt has it", (md.match(/^### \d+\. /gm) ?? []).length === t.qa("article [id^=rule-]").length && md.includes(`The rule in full: ${first}`));
      for (const address of ["/docs/cli", "/docs/using-with-ai"]) {
        const doc = new DOMParser().parseFromString(await (await fetch(address)).text(), "text/html");
        t.check(`${address}'s Rules card`, !!doc.querySelector('#next-steps a[href="/docs/rules"]'));
      }
    },
  },
  {
    name: "phones: nothing scrolls sideways; one rule to a row",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
      const tops = t.qa("#colour [id^=rule-]").map((c) => Math.round(t.rect(c).top));
      t.check("they stack", tops.every((top, i) => i === 0 || top > tops[i - 1]), tops);
    },
  },
];

export default cases;
