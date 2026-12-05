// The Tooltip's page (/components/tooltip): a fixed icon button hosts it; the stage changes the
// tooltip itself (side, alignment, shortcut) and holds it open or lets it live. Each run is a
// function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/tooltip";

const cases = [
  {
    name: "the dock: Side, Align and Shortcut, named on hover; the rail has the motion tools",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the tooltip"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(300);
      // The dock's own names, not the stage's tooltip.
      const tip = () =>
        t.qa("[role=tooltip]").find((e) => !e.closest("[data-canvas] .isolate") && t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0)
          ?.textContent ?? null;
      const names = [];
      for (const control of [...dock.children].filter((c) => c.tagName === "DIV")) {
        await t.move(2, 2);
        await t.until(() => tip() === null, 1500);
        const b = t.rect(control);
        await t.move(b.right - 8, b.top + b.height / 2);
        names.push(await t.until(tip, 1500));
      }
      await t.move(2, 2);
      t.check("Side, Align and Shortcut: no State, the tooltip is always drawn", names.join(",") === "Side,Align,Shortcut", names);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: slow and reduced motion, and reset", rail.join(",") === "Slow motion,Reduced motion,Reset", rail);
    },
  },
  {
    name: "held open: the trigger never moves, and the tooltip sits 6px away on the side and end chosen",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the tooltip"]').find((d) => t.rect(d).width > 0);
      const pick = async (group, label) => {
        await t.click(t.qa(`[aria-label="${group}"] [role=radio]`, dock).find((r) => (r.getAttribute("aria-label") ?? r.textContent.trim()) === label));
        await t.move(2, 2);
        await t.wait(200);
      };
      const trigger = () => t.rect(t.q('[data-canvas] button[aria-label="Copy"]', stage));
      const tooltip = () => t.rect(t.q("[data-canvas] [role=tooltip]", stage));
      const code = () => t.q("pre", stage).textContent;
      const home = trigger();
      const gaps = {};
      for (const side of ["Top", "Right", "Bottom", "Left"]) {
        await pick("Side", side);
        const b = trigger(),
          p = tooltip();
        gaps[side] = Math.round({ Top: b.top - p.bottom, Right: p.left - b.right, Bottom: p.top - b.bottom, Left: b.left - p.right }[side]);
        t.check(`${side}: the trigger stays where it was`, t.near(b.left, home.left, 0.5) && t.near(b.top, home.top, 0.5), [
          b.left,
          home.left,
          b.top,
          home.top,
        ]);
      }
      t.check(
        "6px from the trigger on every side",
        Object.values(gaps).every((g) => g === 6),
        gaps,
      );
      await pick("Side", "Top");
      await pick("Align", "Start");
      t.check("start: its start edge on the trigger's", t.near(tooltip().left, trigger().left, 0.5) && /align="start"/.test(code()));
      await pick("Align", "End");
      t.check("end: its end edge on the trigger's", t.near(tooltip().right, trigger().right, 0.5) && /align="end"/.test(code()));
      await pick("Side", "Left");
      t.check("the code gives side and align", /side="left" align="end"/.test(code()));
    },
  },
  {
    name: "Shortcut: the keys after the words, or words only, in the tooltip and the code",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the tooltip"]').find((d) => t.rect(d).width > 0);
      const tooltip = () => t.q("[data-canvas] [role=tooltip]", stage);
      const code = () => t.q("pre", stage).textContent;
      t.check("keys: a Kbd after Copy, and shortcut in the code", !!t.q("kbd", tooltip()) && /shortcut=\{\["mod", "C"\]\}/.test(code()));
      await t.click(t.qa('[aria-label="Shortcut"] [role=radio]', dock).find((r) => r.textContent.trim() === "No keys"));
      await t.move(2, 2);
      await t.wait(200);
      t.check("no keys: the words alone", !t.q("kbd", tooltip()) && tooltip().textContent.trim() === "Copy" && !/shortcut=/.test(code()));
    },
  },
  {
    name: "the trigger is live: pointing hides the drawing, the real one waits, then lands on the same spot; leaving brings the drawing back",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const drawn = t.q("[data-canvas] .isolate [role=tooltip]", stage);
      const box = t.rect(drawn);
      t.check(
        "at rest the tooltip is drawn, and the code holds nothing",
        getComputedStyle(drawn).visibility === "visible" && !/held still/.test(t.q("pre", stage).textContent),
      );
      const button = t.q('[data-canvas] button[aria-label="Copy"]', stage);
      const live = () =>
        t.qa("[role=tooltip]").find((e) => e !== drawn && e.textContent.startsWith("Copy") && t.rect(e).width > 0 && +getComputedStyle(e).opacity > 0.05);
      const b = t.rect(button);
      await t.move(b.left + b.width / 2, b.top + b.height / 2);
      // The drawing fades aside (150ms) while the real one is still waiting.
      const aside = (await t.until(() => t.seen(drawn) < 0.05, 600)) === true;
      t.check("pointing: the drawing fades aside, and the real one waits", aside && !live());
      const tip = await t.until(live, 1500);
      await t.wait(300);
      const r = tip && t.rect(tip);
      t.check(
        "then the real one shows on the drawing's spot",
        !!r && t.near(r.left, box.left, 1) && t.near(r.top, box.top, 1),
        r && [r.left, box.left, r.top, box.top],
      );
      await t.move(2, 2);
      t.check("leaving: it goes, and the drawing fades back", (await t.until(() => !live(), 1500)) === true && (await t.until(() => t.seen(drawn) > 0.95, 800)) === true);
    },
  },
  {
    name: "reduced motion: the real one fades in where it rests, without growing",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      await t.click(t.qa('[aria-label="Reduced motion"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
      await t.wait(300);
      const b = t.rect(t.q('[data-canvas] button[aria-label="Copy"]', stage));
      await t.move(b.left + b.width / 2, b.top + b.height / 2);
      const widths = new Set();
      for (const t0 = performance.now(); performance.now() - t0 < 900;) {
        const tip = t
          .qa("[role=tooltip]")
          .find((e) => !e.closest("[data-canvas]") && e.textContent.startsWith("Copy") && t.rect(e).width > 0 && +getComputedStyle(e).opacity > 0);
        if (tip) widths.add(t.rect(tip).width.toFixed(1));
        await new Promise((r) => requestAnimationFrame(r));
      }
      await t.move(2, 2);
      t.check("one width all the way in", widths.size === 1, [...widths]);
    },
  },
  {
    name: "phones: three menus and the tools fit; the tooltip is drawn, since touch screens get none live",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the tooltip"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("three menus and the tools", t.qa("button[aria-haspopup]", dock).length === 4 && !!t.q('[aria-label="Preview tools"]', dock));
      await t.click(t.q('[aria-label^="Side:"]', dock));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the Side menu's first line names it", menu?.innerText.split("\n")[0] === "Side", menu?.innerText.slice(0, 30));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("the tooltip is drawn, held open", t.rect(t.q("[data-canvas] [role=tooltip]", stage)).width > 0);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
