// The Card's page (/components/card): only a link card has states, so the stage is a link card
// with a State control, and nothing around it. Each run is a function that runs in the page with
// `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/card";

const cases = [
  {
    name: "the dock: one control, State, named on hover and on its menu's first line, nothing greyed out",
    path,
    run: async (t) => {
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the card"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center" });
      await t.wait(300);
      const tip = () => t.qa("[role=tooltip]").find((e) => t.rect(e).width > 0 && !e.hasAttribute("data-ending-style") && +getComputedStyle(e.parentElement).opacity > 0)?.textContent ?? null;
      const names = [];
      for (const control of [...dock.children].filter((c) => c.tagName === "DIV")) {
        const b = t.rect(control);
        await t.move(b.right - 8, b.top + b.height / 2);
        names.push(await t.until(tip, 1500));
      }
      t.check("State, and nothing else: no ground, no kind", names.join(",") === "State", names);
      await t.click(t.qa("button[aria-haspopup=menu]", dock).find((b) => /Rest/.test(b.textContent)));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the menu's first line names it", menu?.innerText.split("\n")[0] === "State", menu?.innerText.slice(0, 30));
      const choices = t.qa("[role=menuitemradio]").map((i) => i.textContent.trim());
      t.check(
        "Rest, Hover, Pressed and Focus, none greyed out",
        choices.join(",") === "Rest,Hover,Pressed,Focus" && !t.q("[role=menuitemradio][aria-disabled=true]"),
        choices,
      );
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
    },
  },
  {
    name: "the stage: a link card alone, its held states step the fill up, and the code says they aren't props",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const card = () => t.q(".h-96 .bg-lift", stage);
      const code = () => t.q("pre", stage).textContent;
      const next = () => t.qa('[aria-label="Next state"]', stage).find((b) => t.rect(b).width > 0);
      t.check(
        "a link card, with nothing drawn around it or put in it",
        card()?.tagName === "A" && !t.q("a, button", card()) && card().parentElement.className.includes("flex-col") && /href="\/learn\/routing"/.test(code()),
      );
      const look = () => ({
        fill: getComputedStyle(card()).backgroundColor,
        ring: getComputedStyle(card()).outlineStyle,
        held: card().getAttribute("data-force"),
      });
      await t.move(2, 2);
      const seen = { rest: look() };
      for (const state of ["hover", "pressed", "focus"]) {
        await t.click(next());
        await t.move(2, 2);
        await t.wait(300);
        seen[state] = { ...look(), note: new RegExp(`${state} is held still`).test(code()) };
      }
      t.check("hover and pressed each step the fill up", new Set([seen.rest.fill, seen.hover.fill, seen.pressed.fill]).size === 3, seen);
      t.check("focus draws the ring", seen.focus.ring === "solid" && seen.rest.ring !== "solid", [seen.rest.ring, seen.focus.ring]);
      t.check("the code notes each held state", seen.hover.note && seen.pressed.note && seen.focus.note);
      await t.click(next());
      await t.wait(200);
      t.check("back at rest, nothing is held", !card().hasAttribute("data-force") && !/held still/.test(code()));
    },
  },
  {
    name: "at rest it's live: pointing and pressing change its colour, nothing moves, and Tab draws the ring",
    path,
    run: async (t) => {
      const link = t.q("#preview .h-96 a");
      link.scrollIntoView({ block: "center" });
      await t.move(2, 2);
      await t.wait(300);
      const b = t.rect(link);
      const x = b.left + b.width / 2,
        y = b.top + b.height / 2;
      const fill = () => getComputedStyle(link).backgroundColor;
      const rest = fill();
      await t.move(x, y);
      await t.wait(300);
      const hover = fill();
      window.__mouse(JSON.stringify({ x, y, type: "mousePressed", button: "left" }));
      await t.wait(300);
      const pressed = fill();
      const held = t.look(link);
      const size = t.rect(link);
      window.__mouse(JSON.stringify({ x, y, type: "mouseReleased", button: "left" }));
      await t.move(2, 2);
      await t.wait(300);
      t.check("hover and press each step the fill up", new Set([rest, hover, pressed]).size === 3, [rest, hover, pressed]);
      t.check("pressing doesn't shrink it", held.scale === 1 && t.near(size.width, b.width, 0.5) && t.near(size.height, b.height, 0.5), held);
      t.check("the click stays on the page", location.pathname === "/components/card");
      // Keyboard: start just above the card, then Tab onto it.
      window.__mouse(JSON.stringify({ x, y: b.top - 24, type: "mousePressed", button: "left" }));
      window.__mouse(JSON.stringify({ x, y: b.top - 24, type: "mouseReleased", button: "left" }));
      await t.move(2, 2);
      for (let i = 0; i < 20 && document.activeElement !== link; i++) await t.press("Tab");
      await t.wait(200);
      t.check("Tab reaches it and draws the focus ring", link.matches(":focus-visible") && getComputedStyle(link).outlineStyle === "solid");
    },
  },
  {
    name: "phones: the dock is one menu and the tools, and the card fits",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the card"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("one menu and the tools", t.qa("button[aria-haspopup]", dock).length === 2 && !!t.q('[aria-label="Preview tools"]', dock));
      await t.click(t.q('[aria-label^="State:"]', dock));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the menu's first line names it", menu?.innerText.split("\n")[0] === "State", menu?.innerText.slice(0, 30));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      const card = t.rect(t.q(".h-96 a", stage));
      const box = t.rect(t.q(".h-96", stage));
      t.check("the card fits inside the stage", card.left >= box.left && card.right <= box.right, [card.left, card.right, box.left, box.right]);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
