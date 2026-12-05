// The Toast's page (/components/toast): its stage changes the toast itself (kind, description,
// action) and holds it still or sends the real one, which arrives in the page's own stack. Each
// run is a function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/toast";

const cases = [
  {
    name: "the dock: Kind, Description and Action, named on hover; the rail has every tool but Narrow",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the toast"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(300);
      const tip = () => t.qa("[role=tooltip]").find((e) => t.rect(e).width > 0 && !e.hasAttribute("data-ending-style") && +getComputedStyle(e.parentElement).opacity > 0)?.textContent ?? null;
      const names = [];
      for (const control of [...dock.children].filter((c) => c.tagName === "DIV")) {
        await t.move(2, 2);
        await t.until(() => tip() === null, 1500);
        const b = t.rect(control);
        await t.move(b.right - 8, b.top + b.height / 2);
        names.push(await t.until(tip, 1500));
      }
      await t.move(2, 2);
      t.check("Kind, Description and Action: no State, the toast is always shown", names.join(",") === "Kind,Description,Action", names);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: slow and reduced motion, tap area and reset", rail.join(",") === "Slow motion,Reduced motion,Tap area,Reset", rail);
    },
  },
  {
    name: "held: every kind says something real, with its icon; the line and the action come and go, in the code too",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the toast"]').find((d) => t.rect(d).width > 0);
      const pick = async (group, label) => {
        await t.click(t.qa(`[aria-label="${group}"] [role=radio]`, dock).find((r) => (r.getAttribute("aria-label") ?? r.textContent.trim()) === label));
        await t.move(2, 2);
        await t.wait(200);
      };
      const held = () => t.q("[data-canvas] .isolate > div", stage);
      const code = () => t.q("pre", stage).textContent;
      const seen = [];
      for (const [kind, call, title, tone] of [
        ["Plain", "toast(", "Moved to Archive", null],
        ["Success", "toast.success(", "Changes saved", "text-fg-positive"],
        ["Warning", "toast.warning(", "Storage almost full", "text-fg-warning"],
        ["Error", "toast.error(", "Couldn't upload report.pdf", "text-fg-danger"],
      ]) {
        await pick("Kind", kind);
        const icon = t.q("svg", held());
        const ok =
          held().innerText.includes(title) &&
          code().includes(call) &&
          (tone ? icon?.getAttribute("class")?.includes(tone) : !held().querySelector("svg:not(button svg)"));
        seen.push([kind, ok]);
      }
      t.check(
        "Plain, Success, Warning and Error: their own words, icon and call",
        seen.every(([, ok]) => ok),
        seen,
      );
      await pick("Action", "Action");
      t.check("an action: Retry beside the close, and action in the code", !!t.byText("button", "Retry", held()) && /action: \{ label: "Retry"/.test(code()));
      await pick("Description", "No line");
      t.check("no line: the title alone, and no description in the code", !/over 25 MB/.test(held().innerText) && !/description:/.test(code()));
    },
  },
  {
    name: "Preview live: the toast stays on the stage, and the button sends the real one, as it's set, to the page's stack",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the toast"]').find((d) => t.rect(d).width > 0);
      await t.click(t.qa('[aria-label="Action"] [role=radio]', dock).find((r) => r.textContent.trim() === "Action"));
      await t.move(2, 2);
      await t.wait(200);
      const button = t.byText("[data-canvas] button", "Preview live", stage);
      t.check("Preview live sits under the toast", !!button && t.rect(button).top > t.rect(t.byText("[data-canvas] p", "Changes saved", stage)).bottom);
      const stack = () => t.qa("[data-toast]").filter((e) => e.textContent.includes("Changes saved") && !e.hasAttribute("data-ending-style"));
      await t.click(button);
      t.check("a toast arrives, outside the stage", (await t.until(() => stack().length === 1, 2000)) === true && !stack()[0].closest("#preview"));
      t.check(
        "as it's set: with its line and its View action",
        /Your profile is up to date/.test(stack()[0].textContent) && !!t.byText("button", "View", stack()[0]),
      );
      t.check("and the one on the stage stays", !!t.byText("[data-canvas] p", "Changes saved", stage));
      await t.click(button);
      await t.wait(500);
      t.check("pressing again stacks a second", stack().length === 2, stack().length);
    },
  },
  {
    name: "phones: three menus and the tools fit, and the toast fits the stage",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the toast"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("three menus and the tools", t.qa("button[aria-haspopup]", dock).length === 4 && !!t.q('[aria-label="Preview tools"]', dock));
      await t.click(t.q('[aria-label^="Kind:"]', dock));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the Kind menu's first line names it", menu?.innerText.split("\n")[0] === "Kind", menu?.innerText.slice(0, 30));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      const held = t.rect(t.q("[data-canvas] .isolate > div", stage));
      t.check("the toast fits the stage", held.left >= t.rect(t.q("[data-canvas]", stage)).left && held.right <= t.rect(t.q("[data-canvas]", stage)).right);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
