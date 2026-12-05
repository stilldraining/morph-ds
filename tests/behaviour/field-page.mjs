// The Field's page (/components/field): its stage changes the Field itself (its label, its hint,
// its state), its own checks are live at rest, and stepping into Invalid plays the error's whole
// arrival. Each run is a function that runs in the page with `t`, the helpers in
// scripts/test-behaviour.mjs.
const path = "/components/field";

const cases = [
  {
    name: "the dock: Label, Hint and State, named on hover; the rail has the motion tools only",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the field"]').find((d) => t.rect(d).width > 0);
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
      t.check("Label, Hint and State", names.join(",") === "Label,Hint,State", names);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("nothing to tap: slow and reduced motion, and reset", rail.join(",") === "Slow motion,Reduced motion,Reset", rail);
      await t.click(t.qa("button[aria-haspopup=menu]", dock).find((b) => /Rest/.test(b.textContent)));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      const choices = t.qa("[role=menuitemradio]").map((i) => i.textContent.trim());
      t.check(
        "State: Rest, Focus, Invalid and Disabled",
        menu?.innerText.split("\n")[0] === "State" && choices.join(",") === "Rest,Focus,Invalid,Disabled",
        choices,
      );
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
    },
  },
  {
    name: "at rest it's live: each failure has its own message, it clears as it's fixed, and the label never moves",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      // The errors that can be seen: their words, while they're there.
      const errors = () =>
        t
          .qa("[data-canvas] .text-fg-danger", stage)
          .filter((e) => +getComputedStyle(e).opacity > 0.5)
          .map((e) => e.innerText.trim());
      const input = t.q("[data-canvas] input", stage);
      const label = () => t.rect(t.q("[data-canvas] label", stage)).top;
      const top = label();
      await t.click(input);
      for (const k of "ada") await t.press(k);
      await t.press("Tab");
      await t.wait(900);
      t.check("not an email: how to write one", errors().join("|") === "Enter an email address like name@example.com.", errors());
      t.check("the control is marked invalid", input.getAttribute("aria-invalid") === "true");
      await t.click(input);
      for (let i = 0; i < 3; i++) await t.press("Backspace");
      await t.wait(1200);
      t.check("empty: ask for it", errors().join("|") === "Enter your email address.", errors());
      for (const k of "ada@x.io") await t.press(k);
      await t.wait(1200);
      t.check("fixed: no message, cleared as it's typed", errors().length === 0, errors());
      t.check("and the label stayed where it was", t.near(label(), top, 0.5), [top, label()]);
    },
  },
  {
    name: "Invalid: the server's message arrives, its space opening before it, and the code says invalid",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      // The errors that can be seen: their words, while they're there.
      const errors = () =>
        t
          .qa("[data-canvas] .text-fg-danger", stage)
          .filter((e) => +getComputedStyle(e).opacity > 0.5)
          .map((e) => e.innerText.trim());
      const next = () => t.qa('[aria-label="Next state"]', stage).find((b) => t.rect(b).width > 0);
      const code = () => t.q("pre", stage).textContent;
      await t.click(next());
      // Into Invalid with a bare press, so sampling starts at the first frame (the click helper waits after clicking).
      const b = t.rect(next());
      window.__mouse(JSON.stringify({ x: b.left + b.width / 2, y: b.top + b.height / 2, type: "mousePressed", button: "left" }));
      window.__mouse(JSON.stringify({ x: b.left + b.width / 2, y: b.top + b.height / 2, type: "mouseReleased", button: "left" }));
      // Sample the arrival: the space's height and the message's opacity, frame by frame.
      const frames = [];
      for (const t0 = performance.now(); performance.now() - t0 < 600; ) {
        const e = t.q("[data-canvas] .text-fg-danger", stage);
        frames.push(e ? [Math.round(t.rect(e.parentElement.parentElement).height), +getComputedStyle(e).opacity] : [0, 0]);
        await new Promise((r) => requestAnimationFrame(r));
      }
      await t.move(2, 2);
      await t.wait(500);
      const opening = frames.findIndex(([h]) => h > 0);
      const showing = frames.findIndex(([, o]) => o > 0.05);
      t.check("the space starts opening before the words show", opening >= 0 && showing > opening, { opening, showing });
      t.check("the server's message", errors().join("|") === "An account already uses this email.", errors());
      t.check("the code says invalid", /<Field invalid>/.test(code()));
      await t.click(next());
      await t.move(2, 2);
      await t.wait(800);
      const input = t.q("[data-canvas] input", stage);
      t.check(
        "Disabled: the control can't be used, the label dims, no error shows, and the code says disabled",
        input.disabled && t.q("[data-canvas] label", stage).hasAttribute("data-disabled") && errors().length === 0 && /<Field disabled>/.test(code()),
      );
    },
  },
  {
    name: "Focus holds the control's ring; Label and Hint change the parts and the code",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the field"]').find((d) => t.rect(d).width > 0);
      const code = () => t.q("pre", stage).textContent;
      await t.click(t.qa('[aria-label="Next state"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
      await t.wait(200);
      t.check("focus: the ring on the control's edge", getComputedStyle(t.q("[data-canvas] input", stage).parentElement).outlineStyle === "solid");
      t.check("the code says focus is held", /focus is held still/.test(code()));
      const pick = async (group, label) => {
        await t.click(t.qa(`[aria-label="${group}"] [role=radio]`, dock).find((r) => r.textContent.trim() === label));
        await t.move(2, 2);
        await t.wait(250);
      };
      await pick("Label", "Optional");
      t.check(
        "optional: (optional) in the label, and not required",
        /\(optional\)/.test(t.q("[data-canvas] label", stage).textContent) &&
          !t.q("[data-canvas] input", stage).required &&
          /<FieldLabel optional>/.test(code()) &&
          !/ required/.test(code()),
      );
      await pick("Hint", "No hint");
      t.check("no hint: no description, in the page or the code", !t.q("[data-canvas] p", stage) && !/FieldDescription/.test(code()));
    },
  },
  {
    name: "reduced motion: the space opens at once, and the words only fade",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      await t.click(t.qa('[aria-label="Reduced motion"]', stage).find((b) => t.rect(b).width > 0));
      const next = () => t.qa('[aria-label="Next state"]', stage).find((b) => t.rect(b).width > 0);
      await t.click(next());
      await t.click(next());
      const heights = [];
      const ys = [];
      for (let i = 0; i < 20; i++) {
        const e = t.q("[data-canvas] .text-fg-danger", stage);
        if (e) {
          heights.push(Math.round(t.rect(e.parentElement.parentElement).height));
          ys.push(Math.round(t.rect(e).top));
        }
        await new Promise((r) => requestAnimationFrame(r));
      }
      t.check("the space is at its full height from the first frame", heights.length > 0 && new Set(heights).size === 1, heights);
      t.check("the words don't slide", new Set(ys).size === 1, ys);
    },
  },
  {
    name: "phones: three menus and the tools fit; what's typed is 16px",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the field"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("three menus and the tools", t.qa("button[aria-haspopup]", dock).length === 4 && !!t.q('[aria-label="Preview tools"]', dock));
      await t.click(t.q('[aria-label^="Label:"]', dock));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the Label menu's first line names it", menu?.innerText.split("\n")[0] === "Label", menu?.innerText.slice(0, 30));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("16px text on a touch screen", getComputedStyle(t.q("[data-canvas] input", stage)).fontSize === "16px");
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
