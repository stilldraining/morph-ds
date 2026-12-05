// The Button group's page (/components/button-group): its stage changes only the group itself,
// a row of three actions in every colour; joined parts press with colour only, and a disabled
// part keeps the group's shape. Each run is a function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/button-group";

const cases = [
  {
    name: "the dock: each control is named on hover, and the name goes when it's clicked",
    path,
    run: async (t) => {
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the button group"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center" });
      await t.wait(300);
      const tip = () => t.qa("[role=tooltip]").find((e) => t.rect(e).width > 0 && !e.hasAttribute("data-ending-style") && +getComputedStyle(e.parentElement).opacity > 0)?.textContent ?? null;
      const names = [];
      for (const control of [...dock.children].filter((c) => c.tagName === "DIV")) {
        const b = t.rect(control);
        await t.move(b.right - 8, b.top + b.height / 2);
        names.push(await t.until(tip, 1500));
      }
      t.check("Variant, Size and State, each over its own control: no Kind", names.join(",") === "Variant,Size,State", names);
      const state = t.qa("button[aria-haspopup=menu]", dock).pop();
      await t.click(state);
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("opening the state menu puts the name away", (await t.until(() => tip() === null, 1000)) === true);
      t.check("and the menu's first line names it too", menu?.innerText.split("\n")[0] === "State", menu?.innerText.slice(0, 30));
      t.check("no choice is ever greyed out", !t.q("[role=menuitemradio][aria-disabled=true]"));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
    },
  },
  {
    name: "the stage: every colour is a real row of three actions, and the code follows",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const group = () => t.q(".h-96 [role=group]", stage);
      const parts = () => t.qa("button", group()).map((b) => b.innerText.trim());
      const code = () =>
        t
          .qa("pre", stage)
          .map((p) => p.textContent)
          .join(" ");
      const rows = [];
      for (const variant of ["Secondary", "Primary", "Danger"]) {
        await t.click(t.qa(`[role=radio][aria-label="${variant}"]`, stage).find((r) => t.rect(r).width > 0));
        await t.wait(300);
        rows.push([variant, group()?.getAttribute("aria-label"), parts().join(","), code()]);
      }
      t.check(
        "Message, Answer and Member: one row per colour",
        rows.map((r) => r[1] + ":" + r[2]).join(" | ") === "Message:Archive,Snooze,Report | Answer:Reply,Reply all,Forward | Member:Remove,Block,Report",
        rows.map((r) => r[1] + ":" + r[2]),
      );
      t.check("the code names the variant on every part", rows[2][3].split('variant="danger"').length - 1 === 3, rows[2][3].slice(0, 200));
      t.check("no menu and no icon-only parts: those are what's put in a group", !t.q("[aria-haspopup]", group()) && parts().every((p) => p.length > 0));
    },
  },
  {
    name: "pressing a joined part: colour only, so the joins never open",
    path,
    run: async (t) => {
      const group = t.q("#preview .h-96 [role=group]");
      group.scrollIntoView({ block: "center" });
      await t.wait(300);
      const part = t.q("button", group);
      const b = t.rect(part);
      const fill = getComputedStyle(part).backgroundColor;
      const x = b.left + b.width / 2,
        y = b.top + b.height / 2;
      window.__mouse(JSON.stringify({ x, y }));
      window.__mouse(JSON.stringify({ x, y, type: "mousePressed", button: "left" }));
      await t.wait(250);
      const held = t.look(part);
      const pressedFill = getComputedStyle(part).backgroundColor;
      window.__mouse(JSON.stringify({ x, y, type: "mouseReleased", button: "left" }));
      await t.wait(120);
      t.check("it doesn't shrink", held.scale === 1 && t.near(t.rect(part).width, b.width, 0.5), held);
      t.check("its fill changes", pressedFill !== fill, [fill, pressedFill]);
      await t.press("Escape");
    },
  },
  {
    name: "a disabled part keeps the group's fill and edge; only its label dims",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const choose = async (name) => {
        await t.click(t.qa("button[aria-haspopup=menu]", stage).find((b) => t.rect(b).width > 0 && /Rest/.test(b.textContent)));
        await t.until(() => t.q("[role=menu]"), 1500);
        await t.click(t.byText("[role=menuitemradio]", name));
        await t.press("Escape");
        await t.until(() => !t.q("[role=menu]"), 1500);
        await t.wait(300);
      };
      await choose("Disabled");
      for (const variant of ["Secondary", "Primary", "Danger"]) {
        await t.click(t.qa(`[role=radio][aria-label="${variant}"]`, stage).find((r) => t.rect(r).width > 0));
        await t.wait(300);
        const [first, second] = t.qa(".h-96 [role=group] button", stage);
        const a = getComputedStyle(first),
          b = getComputedStyle(second);
        t.check(
          `${variant}: the disabled part has the same fill and edge, a dimmer label, and leaves the tab order`,
          second.disabled && a.backgroundColor === b.backgroundColor && a.borderTopColor === b.borderTopColor && a.color !== b.color,
          [a.backgroundColor, b.backgroundColor, a.color, b.color],
        );
      }
      t.check("the code says it's disabled", /disabled/.test(t.q("pre", stage).textContent));
    },
  },
  {
    name: "phones: the dock fits, each menu names itself, and each part's tap area stays in its own column",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the button group"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("three menus and the tools", t.qa("button[aria-haspopup]", dock).length === 4 && !!t.q('[aria-label="Preview tools"]', dock));
      await t.click(t.q('[aria-label^="Variant:"]', dock));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the Variant menu's first line names it", menu?.innerText.split("\n")[0] === "Variant", menu?.innerText.slice(0, 30));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      // The stage's group comes before the dock's own groups.
      const parts = t.qa("button", t.q("#preview .h-96 [role=group]"));
      const areas = parts.map((p) => {
        const after = getComputedStyle(p, "::after");
        return [Math.round(parseFloat(after.width)), Math.round(parseFloat(after.height)), Math.round(t.rect(p).width)];
      });
      t.check(
        "each tap area is 44px tall, and no wider than its part",
        areas.length === 3 && areas.every(([w, h, own]) => h >= 44 && w <= own && w >= own - 2),
        areas,
      );
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
