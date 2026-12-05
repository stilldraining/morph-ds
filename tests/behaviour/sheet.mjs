// The sheet (components/ui/sheet.tsx) on its bench, app/test/sheet. Each run is a function
// that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs; it can't use
// anything from this file, so each one opens the sheet itself.
const path = "/test/sheet";

const cases = [
  {
    name: "opens from the right: flush, dimmed, focused, the page locked and hidden",
    path,
    run: async (t) => {
      t.click(t.byText("button", "Open sheet"));
      const xs = [];
      for (let i = 0; i < 40; i++) {
        await t.frame();
        const d = t.q("[role=dialog]");
        // Only frames where it can be seen: before its entrance starts it's held at opacity 0.
        if (d && +getComputedStyle(d).opacity > 0) xs.push(Math.round(t.rect(d).left));
      }
      t.check("it slides in from the edge, never seen before it moves", xs.length > 2 && xs[0] > innerWidth - 480 + 100 && xs[0] > xs.at(-1), xs.slice(0, 5));
      await t.wait(1000);
      const d = t.q("[role=dialog]");
      const r = t.rect(d);
      t.check("480 wide, flush to the right edge", r.width === 480 && t.near(r.right, innerWidth), [r.width, r.right, innerWidth]);
      const scrim = t.q(".bg-scrim");
      t.check("the scrim covers the whole screen", t.near(t.rect(scrim).right, innerWidth) && t.rect(scrim).left === 0 && +getComputedStyle(scrim).opacity === 1);
      t.check("named and described", document.getElementById(d.getAttribute("aria-labelledby") ?? "")?.textContent === "Edit profile" && !!document.getElementById(d.getAttribute("aria-describedby") ?? ""));
      t.check("focus on its first field", document.activeElement === t.q("#name"), t.active());
      t.check("the page behind is hidden from screen readers", t.q("main").closest("[aria-hidden=true]") !== null);
      t.check("the page behind doesn't scroll", getComputedStyle(document.documentElement).overflow === "hidden");
      for (let i = 0; i < 12; i++) await t.press("Tab");
      t.check("Tab stays inside", d.contains(document.activeElement), t.active());
    },
  },
  {
    name: "closing: Esc, the close button, Cancel, the scrim, and the page itself",
    path,
    run: async (t) => {
      const openSheet = async () => {
        await t.click(t.byText("button", "Open sheet"));
        await t.until(() => t.q("[role=dialog]"));
        await t.wait(1100);
        return t.q("[role=dialog]");
      };
      const trigger = t.byText("button", "Open sheet");
      await openSheet();
      await t.press("Escape");
      const xs = [];
      for (let i = 0; i < 30; i++) {
        await t.frame();
        const d = t.q("[role=dialog]");
        xs.push(d ? Math.round(t.rect(d).left) : null);
      }
      t.check("Esc slides it back out", xs.filter((x) => x !== null).length > 1 && xs.find((x) => x !== null) < xs.filter((x) => x !== null).at(-1), xs.slice(0, 6));
      await t.until(() => !t.q("[role=dialog]"));
      t.check("then it's gone, focus on the trigger, the page scrolls again", !t.q("[role=dialog]") && document.activeElement === trigger && getComputedStyle(document.documentElement).overflow !== "hidden", t.active());
      for (const [how, act] of [
        ["the close button", async (d) => t.click(t.q('[aria-label="Close"]', d))],
        ["Cancel (SheetClose)", async (d) => t.click(t.byText("button", "Cancel", d))],
        ["a press on the scrim", async () => t.click(t.q(".bg-scrim"), { x: 100, y: 300 })],
        ["the page closing it", async (d) => t.click(t.byText("button", "Close from the page", d))],
      ]) {
        const d = await openSheet();
        await act(d);
        await t.until(() => !t.q("[role=dialog]"), 1500);
        t.check(`${how} closes it, focus back on the trigger`, !t.q("[role=dialog]") && document.activeElement === trigger, t.active());
      }
    },
  },
  {
    name: "on top of it: a menu, and a toast you can use",
    path,
    run: async (t) => {
      const openSheet = async () => {
        await t.click(t.byText("button", "Open sheet"));
        await t.until(() => t.q("[role=dialog]"));
        await t.wait(1100);
        return t.q("[role=dialog]");
      };
      const d = await openSheet();
      const menuTrigger = t.q('[aria-label="Sheet menu"]', d);
      await t.click(menuTrigger);
      await t.wait(400);
      const item = t.byText("[role=menuitem]", "Rename");
      const ir = item && t.rect(item);
      t.check("a menu opened inside it shows above it", !!item && document.elementFromPoint(ir.left + ir.width / 2, ir.top + ir.height / 2)?.closest("[role=menuitem]") === item);
      await t.click(item);
      await t.until(() => !t.q("[role=menu]"));
      t.check("choosing in it keeps the sheet open, focus back on the menu's button", !!t.q("[role=dialog]") && t.q("#chosen").textContent === "Rename" && document.activeElement === menuTrigger, t.active());
      await t.click(t.byText("button", "Raise a toast", d));
      const toast = await t.until(() => t.q("[data-toast]"));
      t.check("a toast shows", !!toast);
      const tr = t.rect(toast);
      t.check("above the sheet and scrim", document.elementFromPoint(tr.left + 20, tr.top + tr.height / 2)?.closest("[data-toast]") === toast);
      t.check("readable by screen readers", !toast.closest("[aria-hidden=true]"));
      await t.press("F8");
      t.check("F8 reaches it", toast.contains(document.activeElement) || document.activeElement === toast, t.active());
      await t.click(t.byText("button", "Undo", toast));
      await t.wait(400);
      t.check("its button works, and the sheet stays open", t.q("#chosen").textContent === "Undo" && !!t.q("[role=dialog]"));
    },
  },
  {
    name: "phones: a bottom sheet that drags",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const openSheet = async () => {
        await t.click(t.byText("button", "Open sheet"));
        await t.until(() => t.q("[role=dialog]"));
        await t.wait(1100);
        return t.q("[role=dialog]");
      };
      const d = await openSheet();
      const r = t.rect(d);
      t.check("a bottom sheet, a header's height from the top", r.left === 0 && r.width === 390 && t.near(r.top, 56) && t.near(r.bottom, 844), r);
      t.check("rounded at the top, with a handle", getComputedStyle(d).borderTopLeftRadius === "16px" && !!t.q("[data-sheet-drag][aria-hidden]", d));
      const h = t.rect(t.q("[data-sheet-drag][aria-hidden]", d));
      await t.drag(h.left + h.width / 2, h.top + 4, 0, 60);
      await t.wait(700);
      t.check("a short drag springs back", !!t.q("[role=dialog]") && t.near(t.rect(t.q("[role=dialog]")).top, 56, 2), t.q("[role=dialog]") && t.rect(t.q("[role=dialog]")).top);
      // Base UI's Drawer: past half its height, or flicked.
      await t.drag(h.left + h.width / 2, h.top + 4, 0, 480);
      await t.until(() => !t.q("[role=dialog]"), 1500);
      t.check("a drag past half its height closes it", !t.q("[role=dialog]"));
    },
  },
  {
    name: "reduced motion: a fade where it rests",
    path,
    reduce: true,
    run: async (t) => {
      t.click(t.byText("button", "Open sheet"));
      const frames = [];
      for (let i = 0; i < 30; i++) {
        await t.frame();
        const d = t.q("[role=dialog]");
        if (d) frames.push({ left: Math.round(t.rect(d).left), opacity: +getComputedStyle(d).opacity });
      }
      t.check("it doesn't move", frames.length > 0 && frames.every((f) => f.left === innerWidth - 480), frames.slice(0, 4));
      t.check("it fades", frames.some((f) => f.opacity > 0 && f.opacity < 1), frames.slice(0, 4));
    },
  },
];

export default cases;
