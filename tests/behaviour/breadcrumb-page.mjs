// The Breadcrumb's page (/components/breadcrumb): its stage is the breadcrumb alone, the rail's
// Narrow tool gives it a narrow container and it folds to one link back by itself, and a state
// can be held on the parent's link. Each run is a function that runs in the page with `t`, the helpers in
// scripts/test-behaviour.mjs.
const path = "/components/breadcrumb";

const cases = [
  {
    name: "the dock: each control is named on hover, the menu names itself, and nothing is greyed out",
    path,
    run: async (t) => {
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the breadcrumb"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center" });
      await t.wait(300);
      const tip = () => t.qa("[role=tooltip]").find((e) => t.rect(e).width > 0 && !e.hasAttribute("data-ending-style") && +getComputedStyle(e.parentElement).opacity > 0)?.textContent ?? null;
      const names = [];
      for (const control of [...dock.children].filter((c) => c.tagName === "DIV")) {
        const b = t.rect(control);
        await t.move(b.right - 8, b.top + b.height / 2);
        names.push(await t.until(tip, 1500));
      }
      t.check("State, and nothing else: no room to pick", names.join(",") === "State", names);
      await t.click(t.qa("button[aria-haspopup=menu]", dock).find((b) => /Rest/.test(b.textContent)));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the State menu's first line names it", menu?.innerText.split("\n")[0] === "State", menu?.innerText.slice(0, 30));
      const choices = t.qa("[role=menuitemradio]").map((i) => i.textContent.trim());
      t.check(
        "Rest, Hover and Focus, with nothing greyed out",
        choices.join(",") === "Rest,Hover,Focus" && !t.q("[role=menuitemradio][aria-disabled=true]"),
        choices,
      );
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
    },
  },
  {
    name: "the width: the breadcrumb alone shows the whole trail, Narrow folds it to one link back, and the code never changes",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const shown = (all) => all.find((e) => t.rect(e).width > 0);
      const nav = () => t.q('.h-96 nav[aria-label="Breadcrumb"]', stage);
      const narrow = () => shown(t.qa('[aria-label="Narrow"]', stage));
      const code = () =>
        t
          .qa("pre", stage)
          .map((p) => p.textContent)
          .join(" ");
      const visible = () =>
        t
          .qa("a, [aria-current=page]", nav())
          .filter((e) => t.rect(e).width > 0)
          .map((e) => e.textContent.trim());
      const wide = { seen: visible(), code: code(), width: t.rect(nav()).width };
      t.check("alone: Billing, Invoices, then the current page", wide.seen.join(",") === "Billing,Invoices,INV-2041", wide);
      t.check(
        "no page title or panel around it: those are scenes",
        t.q(".h-96 .isolate > div", stage).innerText.replace(/\s+/g, " ").trim() === "Billing / Invoices / INV-2041",
      );
      t.check("the current page is plain text, marked as the current page", t.q("[aria-current=page]", nav())?.tagName === "SPAN");
      t.check("the trail is a list, its slashes hidden from screen readers", !!t.q("ol", nav()) && t.qa("ol > li[aria-hidden]", nav()).length === 2);
      await t.click(narrow());
      await t.move(2, 2);
      await t.wait(300);
      const folded = { seen: visible(), code: code(), width: t.rect(nav()).width };
      const box = getComputedStyle(nav().parentElement.parentElement);
      t.check("Narrow: one link back to Invoices, in a container under 448px", folded.seen.join(",") === "Invoices" && folded.width < 448, folded);
      t.check(
        "its edges are dashed, with nothing drawn behind",
        box.borderLeftStyle === "dashed" && box.borderRightStyle === "dashed" && box.backgroundColor === "rgba(0, 0, 0, 0)",
        [box.borderLeftStyle, box.backgroundColor],
      );
      t.check("the corner says it does this by itself", /does this by itself/.test(t.q("[aria-live=polite]", stage).innerText));
      t.check("and the code is the same", wide.code === folded.code);
      await t.click(narrow());
      await t.wait(200);
      t.check("Narrow off: the whole trail again", visible().join(",") === "Billing,Invoices,INV-2041");
    },
  },
  {
    name: "held states land on the parent's link, wide or narrow, and the code says they aren't props",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const shown = (all) => all.find((e) => t.rect(e).width > 0);
      const next = () => shown(t.qa('[aria-label="Next state"]', stage));
      const parent = () => shown(t.qa('.h-96 a[href="#invoices"]', stage));
      const billing = () => t.q('.h-96 a[href="#billing"]', stage);
      const code = () => t.q("pre", stage).textContent;
      await t.move(2, 2);
      await t.click(next());
      await t.move(2, 2);
      await t.wait(300);
      t.check("hover: the parent's link brightens; Billing stays quiet", getComputedStyle(parent()).color !== getComputedStyle(billing()).color, [
        getComputedStyle(parent()).color,
        getComputedStyle(billing()).color,
      ]);
      t.check("the code says hover is held, not a prop", /hover is held still in the preview/.test(code()));
      await t.click(next());
      await t.move(2, 2);
      await t.wait(200);
      t.check(
        "focus: the parent's link has the ring",
        getComputedStyle(parent()).outlineStyle === "solid" && getComputedStyle(parent()).outlineWidth === "2px",
      );
      await t.click(shown(t.qa('[aria-label="Narrow"]', stage)));
      await t.move(2, 2);
      await t.wait(300);
      t.check(
        "narrow, the ring moves to the link back",
        parent()?.textContent.trim() === "Invoices" && getComputedStyle(parent()).outlineStyle === "solid" && !t.q(".h-96 ol", stage).checkVisibility(),
      );
      await t.click(next());
      await t.wait(200);
      t.check("rest: nothing is held", !t.q(".h-96 [data-force]", stage) && !/held still/.test(code()));
    },
  },
  {
    name: "the trail is live: pointing brightens a link, a click stays on the page, and the ring clears the slashes",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const billing = t.q('.h-96 a[href="#billing"]', stage);
      const invoices = t.q('.h-96 ol a[href="#invoices"]', stage);
      billing.scrollIntoView({ block: "center" });
      await t.wait(300);
      const rest = getComputedStyle(billing).color;
      const b = t.rect(billing);
      await t.move(b.left + b.width / 2, b.top + b.height / 2);
      await t.wait(300);
      const hover = getComputedStyle(billing).color;
      const held = t.look(billing);
      t.check("pointing brightens it, and nothing moves", hover !== rest && held.scale === 1 && held.x === 0 && held.y === 0, [rest, hover]);
      await t.click(billing);
      t.check("a click stays on the page", location.pathname === "/components/breadcrumb" && !location.hash);
      await t.move(2, 2);
      // Keyboard: start just above the trail, then Tab onto the parent's link.
      window.__mouse(JSON.stringify({ x: b.left, y: b.top - 24, type: "mousePressed", button: "left" }));
      window.__mouse(JSON.stringify({ x: b.left, y: b.top - 24, type: "mouseReleased", button: "left" }));
      for (let i = 0; i < 20 && document.activeElement !== invoices; i++) await t.press("Tab");
      await t.wait(200);
      t.check("Tab reaches the links, with the ring", invoices.matches(":focus-visible") && getComputedStyle(invoices).outlineStyle === "solid");
      // The ring is drawn 2px out and 2px wide: its outer edge is 4px beyond the link.
      const r = t.rect(invoices);
      const [before, after] = t.qa(".h-96 ol > li[aria-hidden]", stage).map((s) => t.rect(s));
      const clear = [r.left - 4 - before.right, after.left - (r.right + 4)];
      t.check(
        "the ring clears the slashes on both sides by at least 3px (4px at an 8px gap; 2px at the old 6px, which read as touching)",
        clear.every((c) => c >= 3),
        clear,
      );
    },
  },
  {
    name: "phones: the stage is narrow already, so there's no Narrow tool; the link back is 44px to tap",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the breadcrumb"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("one menu and the tools", t.qa("button[aria-haspopup]", dock).length === 2 && !!t.q('[aria-label="Preview tools"]', dock));
      const back = () => t.qa('.h-96 a[href="#invoices"]', stage).find((a) => t.rect(a).width > 0);
      t.check("a phone's stage is narrow: the link back", back()?.textContent.trim() === "Invoices");
      const after = getComputedStyle(back(), "::after");
      t.check("its tap area is at least 44px tall", parseFloat(after.height) >= 44, after.height);
      await t.click(t.q('[aria-label^="State:"]', dock));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the State menu's first line names it", menu?.innerText.split("\n")[0] === "State", menu?.innerText.slice(0, 30));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      await t.click(t.q('[aria-label="Preview tools"]', dock));
      const tools = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the tools menu has no Narrow", !!tools && !/Narrow/.test(tools.innerText) && /Tap area/.test(tools.innerText), tools?.innerText);
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
