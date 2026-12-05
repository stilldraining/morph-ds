// The Segmented control's page (/components/segmented-control): its stage changes the control
// itself (size, icons, track, state), and at rest it's live, so choosing an option shows the
// pill's glide. Each run is a function that runs in the page with `t`, the helpers in
// scripts/test-behaviour.mjs.
const path = "/components/segmented-control";

const cases = [
  {
    name: "the dock: Size, Icon, Track and State, named on hover; the rail has the motion tools and tap area, no Narrow",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the segmented control"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(300);
      const tip = () => t.qa("[role=tooltip]").find((e) => t.rect(e).width > 0 && !e.hasAttribute("data-ending-style") && +getComputedStyle(e.parentElement).opacity > 0)?.textContent ?? null;
      const names = [];
      for (const control of [...dock.children].filter((c) => c.tagName === "DIV")) {
        // Away first, so the last control's name has gone before this one is read.
        await t.move(2, 2);
        await t.until(() => tip() === null, 1500);
        const b = t.rect(control);
        await t.move(b.right - 8, b.top + b.height / 2);
        names.push(await t.until(tip, 1500));
      }
      await t.move(2, 2);
      t.check("Size, Icon, Track and State", names.join(",") === "Size,Icon,Track,State", names);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: slow and reduced motion, tap area and reset", rail.join(",") === "Slow motion,Reduced motion,Tap area,Reset", rail);
      await t.click(t.qa("button[aria-haspopup=menu]", dock).find((b) => /Rest/.test(b.textContent)));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      const choices = t.qa("[role=menuitemradio]").map((i) => i.textContent.trim());
      t.check(
        "State: Rest, Hover, Focus and Disabled, none greyed out",
        choices.join(",") === "Rest,Hover,Focus,Disabled" && !t.q("[role=menuitemradio][aria-disabled=true]"),
        choices,
      );
      t.check("the menu's first line names it", menu?.innerText.split("\n")[0] === "State");
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
    },
  },
  {
    name: "at rest it's live: choosing an option moves the pill there, gliding",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const options = () => t.qa("[data-canvas] [role=radiogroup][aria-label=View] [role=radio]", stage);
      const pill = () => t.q("[data-canvas] [role=radiogroup][aria-label=View] [role=radio] > span[aria-hidden]", stage);
      options()[0].scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(300);
      const from = t.rect(pill()).left;
      const b = t.rect(options()[2]);
      window.__mouse(JSON.stringify({ x: b.left + b.width / 2, y: b.top + b.height / 2, type: "mousePressed", button: "left" }));
      window.__mouse(JSON.stringify({ x: b.left + b.width / 2, y: b.top + b.height / 2, type: "mouseReleased", button: "left" }));
      const seen = new Set();
      for (let i = 0; i < 12; i++) {
        seen.add(Math.round(t.rect(pill()).left));
        await new Promise((r) => requestAnimationFrame(r));
      }
      await t.wait(500);
      t.check("Calendar is chosen", options()[2].getAttribute("aria-checked") === "true");
      t.check("the pill ends on it", t.near(t.rect(pill()).left, t.rect(options()[2]).left, 1), [from, t.rect(pill()).left]);
      t.check("passing through the places between, not jumping", seen.size >= 4, [...seen]);
    },
  },
  {
    name: "held states: hover on an option that isn't chosen, focus on the chosen one, disabled on the group; the code notes them",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const options = () => t.qa("[data-canvas] [role=radiogroup][aria-label=View] [role=radio]", stage);
      const code = () => t.q("pre", stage).textContent;
      const next = () => t.qa('[aria-label="Next state"]', stage).find((b) => t.rect(b).width > 0);
      await t.click(next());
      await t.move(2, 2);
      await t.wait(300);
      const [list, board, calendar] = options().map((o) => getComputedStyle(o).color);
      t.check(
        "hover: Board brightens; Calendar, also not chosen, stays quiet",
        options()[1].getAttribute("data-force") === "hover" && board !== calendar && board === list,
        [list, board, calendar],
      );
      t.check("the code says hover is held", /hover is held still/.test(code()));
      await t.click(next());
      await t.move(2, 2);
      await t.wait(200);
      t.check(
        "focus: the ring is on the chosen option",
        getComputedStyle(options()[0]).outlineStyle === "solid" && options()[0].getAttribute("aria-checked") === "true",
      );
      await t.click(next());
      await t.move(2, 2);
      await t.wait(200);
      t.check(
        "disabled: no option can be chosen, and the code says disabled",
        options().every((o) => o.hasAttribute("data-disabled")) && /^\s*disabled$/m.test(code()),
        options().map((o) => o.getAttribute("data-disabled")),
      );
      await t.click(next());
      await t.wait(200);
      t.check("rest: nothing is held", !t.q("[data-canvas] [data-force]", stage) && !/held still|^\s*disabled$/m.test(code()));
    },
  },
  {
    name: "its props: size sets the height, icon only makes square options read by name, plain drops the track",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the segmented control"]').find((d) => t.rect(d).width > 0);
      const pick = async (group, label) => {
        await t.click(t.qa(`[aria-label="${group}"] [role=radio]`, dock).find((r) => (r.getAttribute("aria-label") ?? r.textContent.trim()) === label));
        await t.move(2, 2);
        await t.wait(300);
      };
      const option = () => t.q("[data-canvas] [role=radiogroup][aria-label=View] [role=radio]", stage);
      const code = () => t.q("pre", stage).textContent;
      const heights = [];
      for (const size of ["Small", "Medium", "Large"]) {
        await pick("Size", size);
        heights.push(Math.round(t.rect(option()).height));
      }
      t.check("28, 36 and 44px options: 32, 40 and 48 with the track", heights.join(",") === "28,36,44", heights);
      await pick("Icon", "Icon only");
      const o = t.rect(option());
      t.check(
        "icon only: square options, each read out by its label, and iconOnly in the code",
        t.near(o.width, o.height, 0.5) && option().getAttribute("aria-label") === "List" && /iconOnly: true/.test(code()),
        [o.width, o.height],
      );
      await pick("Track", "Plain");
      const group = t.q("[data-canvas] [role=radiogroup]", stage);
      t.check(
        "plain: no track behind the options, and plain in the code",
        getComputedStyle(group).backgroundColor === "rgba(0, 0, 0, 0)" && /^\s*plain$/m.test(code()),
      );
    },
  },
  {
    name: "reduced motion: the pill jumps to the new choice",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      await t.click(t.qa('[aria-label="Reduced motion"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
      await t.wait(200);
      const options = () => t.qa("[data-canvas] [role=radiogroup][aria-label=View] [role=radio]", stage);
      const pill = () => t.q("[data-canvas] [role=radiogroup][aria-label=View] [role=radio] > span[aria-hidden]", stage);
      const b = t.rect(options()[2]);
      window.__mouse(JSON.stringify({ x: b.left + b.width / 2, y: b.top + b.height / 2, type: "mousePressed", button: "left" }));
      window.__mouse(JSON.stringify({ x: b.left + b.width / 2, y: b.top + b.height / 2, type: "mouseReleased", button: "left" }));
      const seen = new Set();
      for (let i = 0; i < 12; i++) {
        seen.add(Math.round(t.rect(pill()).left));
        await new Promise((r) => requestAnimationFrame(r));
      }
      // One frame may still show the old place before the choice lands; nothing in between.
      const places = [...seen];
      t.check(
        "no places between: from List straight to Calendar",
        places.length <= 2 &&
          t.near(places[places.length - 1], t.rect(options()[2]).left, 1) &&
          (places.length === 1 || t.near(places[0], t.rect(options()[0]).left, 1)),
        places,
      );
    },
  },
  {
    name: "phones: four menus and the tools fit, each named on its first line; every option is 44px to tap",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the segmented control"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("four menus and the tools", t.qa("button[aria-haspopup]", dock).length === 5 && !!t.q('[aria-label="Preview tools"]', dock));
      await t.click(t.q('[aria-label^="Track:"]', dock));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the Track menu's first line names it", menu?.innerText.split("\n")[0] === "Track", menu?.innerText.slice(0, 30));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      const areas = t
        .qa("[data-canvas] [role=radiogroup][aria-label=View] [role=radio]", stage)
        .map((o) => Math.round(parseFloat(getComputedStyle(o, "::after").height)));
      t.check("each option's tap area is at least 44px tall", areas.length === 3 && areas.every((h) => h >= 44), areas);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
