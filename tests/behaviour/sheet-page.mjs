// The Sheet's page (/components/sheet): the sheet is always drawn over a small window, its
// insides live; Preview live opens the real one, as set, over the whole page. Each run is a
// function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/sheet";

const cases = [
  {
    name: "the dock: Side and Size, named on hover; the rail has every tool but Narrow",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sheet"]').find((d) => t.rect(d).width > 0);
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
      t.check("Side and Size", names.join(",") === "Side,Size", names);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: slow and reduced motion, tap area and reset", rail.join(",") === "Slow motion,Reduced motion,Tap area,Reset", rail);
    },
  },
  {
    name: "drawn: on the side and at the width chosen, against its window's edge; the code gives side and size",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sheet"]').find((d) => t.rect(d).width > 0);
      // The stage is taller than the window here: bring the dock into view before using it.
      dock.scrollIntoView({ block: "end", behavior: "instant" });
      await t.wait(200);
      const pick = async (group, label) => {
        await t.click(t.qa(`[aria-label="${group}"] [role=radio]`, dock).find((r) => (r.getAttribute("aria-label") ?? r.textContent.trim()) === label));
        await t.move(2, 2);
        await t.wait(200);
      };
      const win = () => t.rect(t.q("[data-canvas] .isolate [role=dialog]", stage).parentElement.parentElement);
      const sheet = () => t.rect(t.q("[data-canvas] .isolate [role=dialog]", stage));
      const code = () => t.q("pre", stage).textContent;
      const widths = [];
      for (const size of ["Small", "Medium", "Large"]) {
        await pick("Size", size);
        widths.push(Math.round(sheet().width));
      }
      t.check(
        "right: 320, 480 and 640px wide, against the right edge",
        widths.join(",") === "320,480,640" && t.near(sheet().right, win().right - 1, 1.5),
        widths,
      );
      t.check("the code gives size", /<SheetContent size="lg">/.test(code()));
      await pick("Size", "Medium");
      await pick("Side", "Left");
      t.check("left: against the left edge", t.near(sheet().left, win().left + 1, 1.5) && /side="left"/.test(code()));
      await pick("Side", "Bottom");
      t.check(
        "bottom: spans the window, at its foot",
        t.near(sheet().width, win().width - 2, 2) && t.near(sheet().bottom, win().bottom - 1, 1.5) && /side="bottom">/.test(code()),
      );
      await pick("Side", "Top");
      t.check(
        "top: spans the window, at its head, and no size in the code",
        t.near(sheet().top, win().top + 1, 1.5) && /<SheetContent side="top">/.test(code()),
      );
    },
  },
  {
    name: "the drawing's insides are live: type in its field, point at its buttons",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const input = t.q("[data-canvas] .isolate [role=dialog] input", stage);
      input.closest("[data-canvas]").scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(input);
      await t.press("End");
      await t.press("x");
      t.check("typing changes the name", input.value === "Ada Lovelacex", input.value);
      const cancel = t.byText("[data-canvas] .isolate [role=dialog] button", "Cancel", stage);
      const rest = getComputedStyle(cancel).backgroundColor;
      const b = t.rect(cancel);
      await t.move(b.left + b.width / 2, b.top + b.height / 2);
      await t.wait(250);
      t.check("pointing at Cancel lights it", getComputedStyle(cancel).backgroundColor !== rest);
      await t.move(2, 2);
    },
  },
  {
    name: "Preview live opens the real sheet, as set, over the whole page; Esc closes it and the drawing stays",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const drawn = t.q("[data-canvas] .isolate [role=dialog]", stage);
      await t.click(t.byText("[data-canvas] button", "Preview live", stage));
      const real = await t.until(() => t.qa("[role=dialog]").find((d) => d !== drawn && t.rect(d).width > 0), 1500);
      await t.wait(700);
      const r = real && t.rect(real);
      t.check(
        "on the window's right edge, 480px wide, the window's full height",
        !!r && t.near(r.right, innerWidth, 1) && t.near(r.width, 480, 1) && t.near(r.height, innerHeight, 1),
        r && [r.right, r.width, r.height],
      );
      t.check("titled as drawn", /Edit profile/.test(real?.textContent ?? ""));
      await t.press("Escape");
      t.check("Esc closes it", (await t.until(() => !t.qa("[role=dialog]").some((d) => d !== drawn && t.rect(d).width > 0), 1500)) === true);
      t.check("and the drawing is still there", t.rect(drawn).width > 0);
    },
  },
  {
    name: "phones: side and size do nothing there, so the dock holds only the tools and the corner says what a phone gets; the drawing is a phone's screen, upright",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sheet"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen, inside the stage",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16 && t.rect(dock).bottom <= t.rect(t.q("[data-canvas]", stage)).bottom,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      const menus = t.qa("button[aria-haspopup]", dock).filter((b) => t.rect(b).width > 0);
      const dividers = t.qa("span[aria-hidden]", dock).filter((s) => t.rect(s).width > 0 && !s.closest("button"));
      t.check("only the tools menu, with no divider", menus.length === 1 && !!menus[0].closest('[aria-label="Preview tools"]') && dividers.length === 0, [
        menus.length,
        dividers.length,
      ]);
      t.check("the corner: On phones", /^On phones/.test(t.q("[data-canvas] [aria-live]", stage).textContent));
      const sheet = t.q("[data-canvas] .isolate [role=dialog]", stage);
      const win = t.rect(sheet.parentElement.parentElement);
      t.check("the screen is upright", win.height > win.width * 1.5, [win.width, win.height]);
      t.check(
        "a phone's sheet: from the bottom, full width, with its handle",
        t.near(t.rect(sheet).bottom, win.bottom - 1, 1.5) && t.near(t.rect(sheet).width, win.width - 2, 2) && !!t.q("[data-sheet-drag][aria-hidden]", sheet),
      );
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
  {
    name: "a small tablet (between 40rem and the desktop dock): side and size are back, as menus",
    path,
    width: 700,
    height: 900,
    run: async (t) => {
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sheet"]').find((d) => t.rect(d).width > 0);
      t.check("two menus and the tools", t.qa("button[aria-haspopup]", dock).filter((b) => t.rect(b).width > 0).length === 3);
      t.check("the corner: Right", /^Right/.test(t.q("#preview [data-canvas] [aria-live]").textContent));
    },
  },
];

export default cases;
