// The menu (components/ui/dropdown-menu.tsx) on its bench, app/test/menu. Each run is a
// function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/test/menu";

const cases = [
  {
    name: "opens below its trigger, growing out of it, with the menu focused",
    path,
    run: async (t) => {
      const trigger = t.q('[aria-label="Bench menu"]');
      t.click(trigger);
      const frames = [];
      for (let i = 0; i < 40; i++) {
        await t.frame();
        const m = t.q("[role=menu]");
        if (m) frames.push(t.look(m));
      }
      t.check("the entrance fades and grows (a frame part-way)", frames.some((f) => f.opacity > 0 && f.opacity < 1 && f.scale < 1), frames.slice(0, 4));
      await t.wait(300);
      const menu = t.q("[role=menu]");
      const tr = t.rect(trigger), mr = t.rect(menu);
      t.check("6px below the trigger", t.near(mr.top - tr.bottom, 6), mr.top - tr.bottom);
      t.check("lined up with its start edge", t.near(mr.left, tr.left), [mr.left, tr.left]);
      t.check("settles at full size", t.look(menu).opacity === 1 && t.look(menu).scale === 1, t.look(menu));
      t.check("opened by pointer: the menu has focus, no item is highlighted", document.activeElement === menu && !t.q("[data-highlighted]"), t.active());
      t.check("trigger says it has a menu, now open", trigger.getAttribute("aria-haspopup") === "menu" && trigger.getAttribute("aria-expanded") === "true");
      t.check("on the popover layer", getComputedStyle(menu.parentElement).zIndex === "40");
      const high = t.rect(t.q("#high"));
      const covered = t.qa("[role^=menuitem]", menu).find((i) => { const r = t.rect(i); return r.top + r.height / 2 > high.top && r.top + r.height / 2 < high.bottom; });
      const cr = covered && t.rect(covered);
      t.check("above the page, even where the page uses a high layer", !!covered && document.elementFromPoint(Math.max(cr.left + 8, high.left + 8), cr.top + cr.height / 2)?.closest("[role^=menuitem]") === covered, covered?.textContent);
      t.check("items have menu roles", t.qa("[role^=menuitem]", menu).length === 7, t.qa("[role^=menuitem]", menu).length);
    },
  },
  {
    name: "keys: open, move, type ahead, reach disabled items, close",
    path,
    run: async (t) => {
      const trigger = t.q('[aria-label="Bench menu"]');
      const hl = () => t.q("[role=menu] [data-highlighted]")?.textContent.trim() ?? null;
      trigger.focus();
      await t.press("Enter");
      await t.until(() => hl());
      t.check("Enter opens on the first item", hl()?.startsWith("Edit"), hl());
      await t.press("ArrowDown");
      t.check("↓ moves", hl()?.startsWith("Share"), hl());
      await t.press("d");
      t.check("a letter jumps to the next item starting with it", hl()?.startsWith("Date modified"), hl());
      await t.press("End");
      t.check("End goes to the last", hl()?.startsWith("Delete"), hl());
      await t.press("Home");
      t.check("Home goes to the first", hl()?.startsWith("Edit"), hl());
      await t.press("ArrowUp");
      t.check("↑ from the first wraps to the last", hl()?.startsWith("Delete"), hl());
      await t.press("ArrowUp");
      t.check("a disabled item can be reached", hl()?.startsWith("Archive"), hl());
      await t.press("Enter");
      await t.wait(200);
      t.check("but not chosen", !!t.q("[role=menu]") && t.q("#chosen").textContent === "");
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"));
      t.check("Esc closes it and focus returns to the trigger", !t.q("[role=menu]") && document.activeElement === trigger, t.active());
      await t.press("ArrowUp");
      await t.until(() => hl());
      t.check("↑ on the trigger opens on the last item that can be chosen", hl()?.startsWith("Delete"), hl());
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"));
      await t.press(" ");
      await t.until(() => hl());
      t.check("Space opens on the first item", hl()?.startsWith("Edit"), hl());
      await t.press("Escape");
    },
  },
  {
    name: "closing: the fade plays, then it's gone",
    path,
    run: async (t) => {
      const trigger = t.q('[aria-label="Bench menu"]');
      await t.click(trigger);
      await t.wait(300);
      await t.press("Escape");
      const opacities = [];
      for (let i = 0; i < 30; i++) {
        await t.frame();
        const m = t.q("[role=menu]");
        opacities.push(m ? +getComputedStyle(m).opacity : null);
      }
      t.check("a frame part-way through the fade", opacities.some((o) => o !== null && o > 0 && o < 1), opacities.slice(0, 8));
      await t.until(() => !t.q("[role=menu]"));
      t.check("then removed", !t.q("[role=menu]"));
    },
  },
  {
    name: "submenus: by pointer, across a diagonal, and by keys",
    path,
    run: async (t) => {
      const trigger = t.q('[aria-label="Bench menu"]');
      await t.click(trigger);
      await t.wait(300);
      const share = t.byText("[role^=menuitem]", "Share");
      const sb = t.rect(share);
      const at = performance.now();
      await t.move(sb.left + 30, sb.top + sb.height / 2);
      await t.until(() => t.qa("[role=menu]").length === 2);
      const after = performance.now() - at;
      t.check("pointing opens it after a moment (about 100ms)", after > 60 && after < 500, Math.round(after));
      await t.wait(300);
      const [root, sub] = t.qa("[role=menu]");
      const first = t.q("[role^=menuitem]", sub);
      t.check("its first item is level with the item that opened it", t.near(t.rect(first).top, sb.top), [t.rect(first).top, sb.top]);
      t.check("4px clear of the menu", t.near(t.rect(sub).left - t.rect(root).right, 4), t.rect(sub).left - t.rect(root).right);
      t.check("the item shows it's open", share.hasAttribute("data-popup-open") && share.getAttribute("aria-expanded") === "true");
      const target = t.rect(t.qa("[role^=menuitem]", sub)[1]);
      for (let i = 1; i <= 6; i++) await t.move(sb.left + 30 + ((target.left + 20 - sb.left - 30) * i) / 6, sb.top + sb.height / 2 + ((target.top + 10 - sb.top - sb.height / 2) * i) / 6);
      await t.wait(200);
      t.check("crossing diagonally into it keeps it open", t.qa("[role=menu]").length === 2);
      const edit = t.rect(t.byText("[role^=menuitem]", "Edit"));
      const left = performance.now();
      await t.move(edit.left + 30, edit.top + 10);
      await t.until(() => t.qa("[role=menu]").length === 1);
      const gone = performance.now() - left;
      t.check("pointing at another item closes it after a moment", gone > 100 && gone < 800, Math.round(gone));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"));

      const hl = () => t.qa("[role=menu] [data-highlighted]").map((e) => e.textContent.trim().slice(0, 12));
      trigger.focus();
      await t.press("Enter");
      await t.until(() => hl().length);
      await t.press("ArrowDown");
      await t.press("ArrowRight");
      await t.until(() => t.qa("[role=menu]").length === 2);
      await t.wait(150);
      t.check("→ opens it on its first item", hl().some((h) => h.startsWith("Copy link")), hl());
      await t.press("ArrowLeft");
      await t.until(() => t.qa("[role=menu]").length === 1);
      t.check("← closes it, back on its item", hl()[0]?.startsWith("Share"), hl());
      await t.press("ArrowRight");
      await t.until(() => t.qa("[role=menu]").length === 2);
      await t.press("Escape");
      await t.until(() => t.qa("[role=menu]").length === 1);
      t.check("Esc closes only the submenu", t.qa("[role=menu]").length === 1 && hl()[0]?.startsWith("Share"), hl());
      await t.press("ArrowRight");
      await t.until(() => t.qa("[role=menu]").length === 2);
      await t.wait(150);
      await t.press("Enter");
      await t.until(() => !t.q("[role=menu]"));
      t.check("choosing in it closes everything, focus to the trigger", !t.q("[role=menu]") && t.q("#chosen").textContent === "Copy link" && document.activeElement === trigger, t.active());
    },
  },
  {
    name: "ticks and radios: a click or Space keeps it open, Enter closes",
    path,
    run: async (t) => {
      const trigger = t.q('[aria-label="Bench menu"]');
      const hl = () => t.q("[role=menu] [data-highlighted]")?.textContent.trim() ?? "";
      const tick = () => t.byText("[role=menuitemcheckbox]", "Show hidden");
      await t.click(trigger);
      await t.wait(300);
      await t.click(tick());
      t.check("a click ticks it and leaves the menu open", tick()?.getAttribute("aria-checked") === "true" && !!t.q("[role=menu]"));
      for (let i = 0; i < 10 && !hl().startsWith("Show hidden"); i++) await t.press("ArrowDown");
      await t.press(" ");
      t.check("Space unticks it and leaves the menu open", tick()?.getAttribute("aria-checked") === "false" && !!t.q("[role=menu]"));
      await t.press("Enter");
      await t.until(() => !t.q("[role=menu]"));
      t.check("Enter ticks it and closes, focus to the trigger", !t.q("[role=menu]") && document.activeElement === trigger, t.active());
      await t.click(trigger);
      await t.wait(300);
      for (let i = 0; i < 10 && !hl().startsWith("Date modified"); i++) await t.press("ArrowDown");
      await t.press(" ");
      t.check("Space chooses a radio and leaves the menu open", t.byText("[role=menuitemradio]", "Date")?.getAttribute("aria-checked") === "true" && !!t.q("[role=menu]"));
      await t.press("ArrowUp");
      await t.press("Enter");
      await t.until(() => !t.q("[role=menu]"));
      t.check("Enter chooses one and closes", !t.q("[role=menu]"));
    },
  },
  {
    name: "outside, Tab, choosing, names and forgetting a submenu",
    path,
    run: async (t) => {
      const trigger = t.q('[aria-label="Bench menu"]');
      const outside = t.q("#outside");
      await t.click(trigger);
      await t.wait(300);
      let clicked = 0;
      outside.addEventListener("click", () => clicked++, { once: true });
      await t.click(outside);
      await t.until(() => !t.q("[role=menu]"));
      t.check("a click outside closes it, and lands where it was aimed", !t.q("[role=menu]") && clicked === 1 && document.activeElement === outside, t.active());
      await t.click(trigger);
      await t.wait(300);
      await t.press("Tab");
      await t.until(() => !t.q("[role=menu]"));
      t.check("Tab closes it and carries on from the trigger", !t.q("[role=menu]") && document.activeElement === outside, t.active());
      await t.click(trigger);
      await t.wait(300);
      const groups = t.qa("[role=menu] [role=group]").map((g) => document.getElementById(g.getAttribute("aria-labelledby") ?? "")?.textContent);
      t.check("groups are named by their labels", groups.join() === "View,Sort by", groups);
      const archive = t.byText("[role^=menuitem]", "Archive");
      t.check("a disabled item is described by its reason", document.getElementById(archive.getAttribute("aria-describedby") ?? "")?.textContent === "Only the owner can archive" && archive.getAttribute("aria-disabled") === "true");
      const sb = t.rect(t.byText("[role^=menuitem]", "Share"));
      await t.move(sb.left + 30, sb.top + 10);
      await t.until(() => t.qa("[role=menu]").length === 2);
      await t.press("Escape");
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"));
      await t.click(trigger);
      await t.wait(400);
      t.check("reopened, it doesn't bring its submenu back", t.qa("[role=menu]").length === 1);
      await t.click(t.byText("[role^=menuitem]", "Edit"));
      await t.until(() => !t.q("[role=menu]"));
      t.check("choosing an item closes it, focus to the trigger", t.q("#chosen").textContent === "Edit" && document.activeElement === trigger, t.active());
    },
  },
  {
    name: "closed by the page, and flipped above near the bottom",
    path,
    run: async (t) => {
      const controlled = t.q('[aria-label="Controlled menu"]');
      await t.click(controlled);
      await t.wait(300);
      await t.click(t.byText("[role=menuitemradio]", "Date"));
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("a menu the page closes goes away", !t.q("[role=menu]"));
      const low = t.q('[aria-label="Low menu"]');
      await t.click(low);
      await t.wait(400);
      const menu = t.q("[role=menu]");
      t.check("near the bottom it opens above", menu?.getAttribute("data-side") === "top" && t.near(t.rect(low).top - t.rect(menu).bottom, 6), menu && [menu.getAttribute("data-side"), t.rect(low).top - t.rect(menu).bottom]);
      const frames = [];
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"));
      await t.click(low);
      for (let i = 0; i < 30; i++) {
        await t.frame();
        const m = t.q("[role=menu]");
        if (m) frames.push(t.look(m));
      }
      t.check("flipped, it grows from below (moving up into place)", frames.some((f) => f.y > 0 && f.opacity < 1), frames.slice(0, 4));
    },
  },
  {
    name: "a link item: a real link, followed by a click or Enter, and the menu closes",
    path,
    run: async (t) => {
      const low = t.q('[aria-label="Low menu"]');
      await t.click(low);
      await t.wait(400);
      const help = t.byText("[role=menuitem]", "Help");
      t.check("an item that's a link, with its address", help?.tagName === "A" && help.getAttribute("href") === "#help", help?.outerHTML.slice(0, 100));
      await t.click(help);
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("a click follows it and closes the menu", location.hash === "#help" && !t.q("[role=menu]"), [location.hash, !!t.q("[role=menu]")]);
      history.replaceState(null, "", location.pathname);
      low.focus();
      await t.press("ArrowUp");
      await t.until(() => t.q("[role=menu] [data-highlighted]"));
      t.check("keys reach it like any item", t.q("[role=menu] [data-highlighted]")?.textContent.trim() === "Help", t.q("[role=menu] [data-highlighted]")?.textContent);
      await t.press("Enter");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("Enter follows it and closes the menu", location.hash === "#help" && !t.q("[role=menu]"), [location.hash, !!t.q("[role=menu]")]);
      history.replaceState(null, "", location.pathname);
    },
  },
  {
    name: "reduced motion: a fade, with no movement",
    path,
    reduce: true,
    run: async (t) => {
      t.click(t.q('[aria-label="Bench menu"]'));
      const frames = [];
      for (let i = 0; i < 40; i++) {
        await t.frame();
        const m = t.q("[role=menu]");
        if (m) frames.push(t.look(m));
      }
      t.check("it fades", frames.some((f) => f.opacity > 0 && f.opacity < 1), frames.slice(0, 4));
      t.check("it doesn't grow or move", frames.every((f) => f.scale === 1 && f.x === 0 && f.y === 0), frames.slice(0, 4));
    },
  },
];

export default cases;
