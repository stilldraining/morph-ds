// The Menu's page (/components/dropdown-menu): the menu is always shown, held open where it opens;
// its trigger is live, and the real menu opens in the same place. Each run is a function that
// runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/dropdown-menu";

const cases = [
  {
    name: "the page is the Menu's, at its registry name; the dock is Side, Align and State; the rail has every tool but Narrow",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      t.check("titled Menu", t.q("h1")?.textContent.trim() === "Menu");
      t.check(
        "the sidebar's Menu links here",
        t.qa("nav a").some((a) => a.textContent.trim() === "Menu" && a.getAttribute("href")?.endsWith("/components/dropdown-menu")),
      );
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the menu"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(300);
      const tip = () => t.qa("[role=tooltip]").find((e) => t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0)?.textContent ?? null;
      const names = [];
      for (const control of [...dock.children].filter((c) => c.tagName === "DIV")) {
        await t.move(2, 2);
        await t.until(() => tip() === null, 1500);
        const b = t.rect(control);
        await t.move(b.right - 8, b.top + b.height / 2);
        names.push(await t.until(tip, 1500));
      }
      await t.move(2, 2);
      t.check("Side, Align and State", names.join(",") === "Side,Align,State", names);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: slow and reduced motion, tap area and reset", rail.join(",") === "Slow motion,Reduced motion,Tap area,Reset", rail);
    },
  },
  {
    name: "held open: 6px from its trigger, on the side and edge chosen, and the code gives side and align",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the menu"]').find((d) => t.rect(d).width > 0);
      const pick = async (group, label) => {
        await t.click(t.qa(`[aria-label="${group}"] [role=radio]`, dock).find((r) => (r.getAttribute("aria-label") ?? r.textContent.trim()) === label));
        await t.move(2, 2);
        await t.wait(200);
      };
      const trigger = () => t.rect(t.q("[data-canvas] button[aria-haspopup]", stage));
      const menu = () => t.rect(t.q("[data-canvas] .isolate [role=menu]", stage));
      const code = () => t.q("pre", stage).textContent;
      t.check("below, start edges lined up", t.near(menu().top - trigger().bottom, 6, 0.5) && t.near(menu().left, trigger().left, 0.5), [
        menu().top - trigger().bottom,
      ]);
      await pick("Align", "End");
      t.check("end: end edges lined up", t.near(menu().right, trigger().right, 0.5) && /align="end"/.test(code()));
      await pick("Side", "Top");
      t.check("top: above, 6px away", t.near(trigger().top - menu().bottom, 6, 0.5) && /side="top" align="end"/.test(code()));
    },
  },
  {
    name: "the drawing answers the pointer like the real menu: one item lit at a time, never a disabled one; a held state wins",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const items = () => t.qa("[data-canvas] .isolate [role=menuitem]", stage);
      const lit = () =>
        items()
          .map((i) => (i.hasAttribute("data-highlighted") ? "H" : "-"))
          .join("");
      const point = async (i) => {
        const r = t.rect(items()[i]);
        await t.move(r.left + 30, r.top + r.height / 2);
        await t.wait(120);
      };
      await point(0);
      const rename = [lit(), getComputedStyle(items()[0]).backgroundColor];
      await point(2);
      const archive = lit();
      await point(3);
      const remove = [lit(), getComputedStyle(items()[3]).backgroundColor];
      await t.move(2, 2);
      await t.wait(120);
      const away = lit();
      t.check("Rename lights under the pointer", rename[0] === "H---" && rename[1] !== "rgba(0, 0, 0, 0)", rename);
      t.check("the disabled Archive never lights", archive === "----", archive);
      t.check("Delete lights in its danger tint", remove[0] === "---H" && remove[1] !== rename[1], remove);
      t.check("leaving, nothing stays lit", away === "----", away);
      await t.click(t.qa('[aria-label="Next state"]', stage).find((b) => t.rect(b).width > 0));
      await point(3);
      t.check("a held Highlight wins over the pointer", lit() === "H---", lit());
    },
  },
  {
    name: "the trigger is live: the real menu opens exactly where the held one is, which steps aside, and comes back when it closes",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const held = t.q("[data-canvas] .isolate [role=menu]", stage);
      const box = t.rect(held);
      await t.click(t.q("[data-canvas] button[aria-haspopup]", stage));
      const real = await t.until(() => t.qa("[role=menu]").find((m) => m !== held && t.rect(m).width > 0), 1500);
      await t.wait(400);
      const r = real && t.rect(real);
      t.check(
        "the real menu lands on the held one's place",
        !!r && t.near(r.left, box.left, 1) && t.near(r.top, box.top, 1) && t.near(r.width, box.width, 1),
        r && [r.left, box.left, r.top, box.top],
      );
      t.check(
        "the held one steps aside",
        getComputedStyle(held.parentElement.parentElement).visibility === "hidden" || getComputedStyle(held).visibility === "hidden",
      );
      await t.press("Escape");
      await t.until(() => !t.qa("[role=menu]").some((m) => m !== held && t.rect(m).width > 0), 1500);
      await t.wait(200);
      t.check("closed, the held one is back", getComputedStyle(held).visibility === "visible");
    },
  },
  {
    name: "a press shows the pressed colour, held and live: the highlight never hides it",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const next = () => t.qa('[aria-label="Next state"]', stage).find((b) => t.rect(b).width > 0);
      const first = () => t.q("[data-canvas] .isolate [role=menuitem]", stage);
      const fills = { rest: getComputedStyle(first()).backgroundColor };
      for (const state of ["highlight", "pressed"]) {
        await t.click(next());
        await t.move(2, 2);
        await t.wait(200);
        fills[state] = getComputedStyle(first()).backgroundColor;
      }
      t.check("held: rest, highlight and pressed are three fills", new Set(Object.values(fills)).size === 3, fills);
      t.check("the code says the press is held, not a prop", /the press is held still/.test(t.q("pre", stage).textContent));
      await t.click(next());
      await t.click(t.q("[data-canvas] button[aria-haspopup]", stage));
      const item = await t.until(
        () => t.qa("[role=menuitem]").find((i) => i.textContent.includes("Rename") && !i.closest(".isolate [role=menu]") && t.rect(i).width > 0),
        1500,
      );
      await t.wait(300);
      const b = t.rect(item);
      await t.move(b.left + 20, b.top + b.height / 2);
      await t.wait(150);
      const hover = getComputedStyle(item).backgroundColor;
      window.__mouse(JSON.stringify({ x: b.left + 20, y: b.top + b.height / 2, type: "mousePressed", button: "left" }));
      await t.wait(150);
      const pressed = getComputedStyle(item).backgroundColor;
      window.__mouse(JSON.stringify({ x: b.left + 20, y: b.top + b.height / 2, type: "mouseReleased", button: "left" }));
      t.check("live: pressing a highlighted item takes the pressed fill", hover !== pressed && pressed === fills.pressed, [hover, pressed]);
    },
  },
  {
    name: "phones: three menus and the tools fit, and the held menu fits the stage",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the menu"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("three menus and the tools", t.qa("button[aria-haspopup=menu]", dock).length === 4 && !!t.q('[aria-label="Preview tools"]', dock));
      const m = t.rect(t.q("[data-canvas] .isolate [role=menu]", stage));
      const c = t.rect(t.q("[data-canvas]", stage));
      t.check("the menu fits the stage", m.left >= c.left && m.right <= c.right, [m.left, m.right, c.left, c.right]);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
