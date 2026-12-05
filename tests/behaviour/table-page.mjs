// The Table's page (/components/table): a table has no states, so its stage changes what its
// own code responds to, where it stacks and the width of its space, on a tall stage that never
// moves its dock. Each run is a function that runs in the page with `t`, the helpers in
// scripts/test-behaviour.mjs.
const path = "/components/table";

const cases = [
  {
    name: "the dock is one control, Stacks; the rail has only Narrow and Reset; no Keyboard section",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the table"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(300);
      const tip = () => t.qa("[role=tooltip]").find((e) => t.rect(e).width > 0 && !e.hasAttribute("data-ending-style") && +getComputedStyle(e.parentElement).opacity > 0)?.textContent ?? null;
      const b = t.rect([...dock.children].find((c) => c.tagName === "DIV"));
      const scroller = t.q("main");
      const before = scroller.scrollTop;
      // Pointing at 4XL previews a stacked table, a different shape: the page must not scroll.
      await t.move(b.right - 8, b.top + b.height / 2);
      const named = await t.until(tip, 1500);
      t.check("pointing at a choice that changes the table's shape doesn't scroll the page", scroller.scrollTop === before, [before, scroller.scrollTop]);
      t.check("pointing at it names it Stacks", named === "Stacks", [
        named,
        document.elementFromPoint(b.right - 8, b.top + b.height / 2)?.getAttribute("aria-label"),
        t
          .qa("[role=tooltip]")
          .map((e) => [e.textContent, t.rect(e).width, getComputedStyle(e.parentElement).opacity].join(":"))
          .filter((x) => /Stacks/.test(x)),
      ]);
      await t.move(2, 2);
      const choices = t.qa("[role=radio]", dock).map((r) => r.textContent.trim());
      t.check("Never, Form and 4XL", choices.join(",") === "Never,Form,4XL", choices);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("nothing moves and nothing is tapped, so the rail is only Narrow and Reset", rail.join(",") === "Narrow,Reset", rail);
      const listed = t
        .qa("nav a")
        .filter((a) => a.getAttribute("href")?.startsWith("#") && t.rect(a).width > 0)
        .map((a) => a.textContent);
      t.check("the page lists Preview, Installation, API and Related", listed.join(",") === "Preview,Installation,API,Related", listed);
    },
  },
  {
    name: "Stacks: Form and Never keep the columns here, 4XL stacks already; the code says stack",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const table = () => t.q("[data-canvas] table", stage);
      const code = () => t.q("pre", stage).textContent;
      const pick = async (name) => {
        await t.click(t.qa("[role=radio]", stage).find((r) => t.rect(r).width > 0 && r.textContent.trim() === name));
        await t.move(2, 2);
        await t.wait(300);
        return { display: getComputedStyle(table()).display, code: code() };
      };
      const form = await pick("Form");
      const never = await pick("Never");
      const xl = await pick("4XL");
      t.check("Form: still a table at reading width", form.display === "table" && /<Table stack="form">/.test(form.code), form.display);
      t.check("Never: a table, with no stack in the code", never.display === "table" && /<Table>/.test(never.code), never.display);
      t.check("4XL: stacked, being under 896px", xl.display === "block" && /<Table stack="4xl">/.test(xl.code), xl.display);
    },
  },
  {
    name: "Narrow: Form stacks with every name clear of its value, Never scrolls inside its frame, the page never does",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const table = () => t.q("[data-canvas] table", stage);
      const pick = async (name) => {
        await t.click(t.qa("[role=radio]", stage).find((r) => t.rect(r).width > 0 && r.textContent.trim() === name));
        await t.move(2, 2);
        await t.wait(300);
      };
      await t.click(t.qa('[aria-label="Narrow"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
      await t.wait(300);
      await pick("Form");
      t.check("Form stacks in a narrow space", getComputedStyle(table()).display === "block");
      const pairs = t.qa("td[data-stacked=label]", table()).map((td) => {
        // The name's text, not its box: the gap is the box's own padding.
        const [name, value] = td.children;
        const text = document.createRange();
        text.selectNodeContents(name);
        return [text.getBoundingClientRect().right, t.rect(value).left];
      });
      t.check(
        "every column name ends at least 8px before its value, and the values line up",
        pairs.length === 4 && pairs.every(([r, l]) => l - r >= 7.5) && new Set(pairs.map(([, l]) => Math.round(l))).size === 1,
        pairs,
      );
      await pick("Never");
      const frame = table().parentElement;
      t.check("Never scrolls sideways inside its frame", frame.scrollWidth > frame.clientWidth + 100, [frame.scrollWidth, frame.clientWidth]);
      t.check("and the page doesn't", document.documentElement.scrollWidth === document.documentElement.clientWidth, document.documentElement.scrollWidth);
    },
  },
  {
    name: "a tall stage: every choice fits between the corner and the dock, and the dock never moves",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const canvas = t.q("[data-canvas]", stage);
      t.check("512px tall", t.near(t.rect(canvas).height, 512, 1), t.rect(canvas).height);
      const dock = () => t.qa('[role=toolbar][aria-label="Configure the table"]', stage).find((d) => t.rect(d).width > 0);
      const narrow = t.qa('[aria-label="Narrow"]', stage).find((b) => t.rect(b).width > 0);
      const seen = [];
      for (const tool of [false, true]) {
        if (tool) {
          await t.click(narrow);
          await t.move(2, 2);
        }
        for (const name of ["Never", "Form", "4XL"]) {
          await t.click(t.qa("[role=radio]", stage).find((r) => t.rect(r).width > 0 && r.textContent.trim() === name));
          await t.move(2, 2);
          await t.wait(300);
          const table = t.rect(t.q("[data-canvas] table", stage).parentElement);
          const corner = t.rect(t.q("[aria-live=polite]", stage));
          seen.push({
            name,
            narrow: tool,
            gapAbove: Math.round(table.top - corner.bottom),
            gapBelow: Math.round(t.rect(dock()).top - table.bottom),
            dock: Math.round(t.rect(dock()).top),
          });
        }
      }
      t.check(
        "nothing overlaps the corner or the dock",
        seen.every((s) => s.gapAbove >= 8 && s.gapBelow >= 8),
        seen,
      );
      t.check(
        "the dock stays put",
        new Set(seen.map((s) => s.dock)).size === 1,
        seen.map((s) => s.dock),
      );
    },
  },
  {
    name: "phones: one menu, named on its first line, no tools; the table stacks and fits",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the table"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check(
        "one menu, and no tools menu: Narrow is left out on a phone",
        t.qa("button[aria-haspopup]", dock).length === 1 && !t.q('[aria-label="Preview tools"]', dock),
      );
      await t.click(t.q('[aria-label^="Stacks:"]', dock));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the menu's first line names it", menu?.innerText.split("\n")[0] === "Stacks", menu?.innerText.slice(0, 30));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("a phone's space is narrow: the table stacks", getComputedStyle(t.q("[data-canvas] table", stage)).display === "block");
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
