// The Input's page (/components/input): its stage changes the Input itself (size, what's inside
// its frame, state), each choice a real field, and at rest it's live. Each run is a function that
// runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/input";

const cases = [
  {
    name: "the dock: Size, Inside and State, named on hover; the rail has the motion tools and tap area",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the input"]').find((d) => t.rect(d).width > 0);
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
      t.check("Size, Inside and State", names.join(",") === "Size,Inside,State", names);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: slow and reduced motion, tap area and reset", rail.join(",") === "Slow motion,Reduced motion,Tap area,Reset", rail);
      const menuOf = async (now) => {
        await t.click(t.qa("button[aria-haspopup=menu]", dock).find((b) => b.textContent.includes(now)));
        const menu = await t.until(() => t.q("[role=menu]"), 1500);
        const choices = t.qa("[role=menuitemradio]").map((i) => i.textContent.trim());
        const first = menu?.innerText.split("\n")[0];
        await t.press("Escape");
        await t.until(() => !t.q("[role=menu]"), 1500);
        return { first, choices };
      };
      const inside = await menuOf("An icon");
      t.check(
        "Inside: nothing, an icon, a prefix, a suffix, an action or a password",
        inside.first === "Inside" && inside.choices.join(",") === "Nothing,An icon,A prefix,A suffix,An action,A password",
        inside,
      );
      const state = await menuOf("Rest");
      t.check(
        "State: Rest, Hover, Focus, Read-only and Disabled; no Invalid",
        state.first === "State" && state.choices.join(",") === "Rest,Hover,Focus,Read-only,Disabled",
        state,
      );
    },
  },
  {
    name: "Inside: every choice is a real field, and the code gives its prop",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const frame = () => t.q("[data-canvas] input", stage).parentElement;
      const field = () => t.q("[data-canvas] input", stage);
      const code = () => t.q("pre", stage).textContent;
      const next = () => t.qa('[aria-label="Next inside"]', stage).find((b) => t.rect(b).width > 0);
      const step = async () => {
        await t.click(next());
        await t.move(2, 2);
        await t.wait(250);
      };
      t.check(
        "an icon: a search, the icon in the frame",
        field().getAttribute("aria-label") === "Search" && !!t.q("svg", frame()) && /icon=\{<Search \/>\}/.test(code()),
      );
      await step();
      t.check("a prefix: https:// inside, before the text", /^https:\/\//.test(frame().innerText.trim()) && /prefix="https:\/\/"/.test(code()));
      await step();
      t.check("a suffix: kg after the text", /kg$/.test(frame().innerText.trim()) && /suffix="kg"/.test(code()));
      await step();
      const clear = t.q('button[aria-label="Clear"]', frame());
      t.check("an action: a Clear button, and the field has text", !!clear && field().value === "Quarterly report" && /action=/.test(code()));
      await t.click(clear);
      t.check("Clear empties it", field().value === "");
      await step();
      const show = t.q('button[aria-label="Show password"]', frame());
      t.check("a password: hidden, with its own Show button", field().type === "password" && !!show && /type="password"/.test(code()));
      await t.click(show);
      t.check("Show reveals it", field().type === "text" && !!t.q('button[aria-label="Hide password"]', frame()));
      await step();
      t.check(
        "nothing: just the text, a name",
        field().getAttribute("aria-label") === "Name" && !t.q("svg, button", frame()) && !/icon=|prefix=|suffix=|action=/.test(code()),
      );
    },
  },
  {
    name: "at rest it's live: type in it, and focus from the pointer shows the ring on the edge",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const field = t.q("[data-canvas] input", stage);
      await t.click(field);
      await t.press("a");
      await t.press("b");
      t.check("what's typed shows", field.value === "ab", field.value);
      const frame = getComputedStyle(field.parentElement);
      t.check("the ring is on the edge, with no gap", frame.outlineStyle === "solid" && frame.outlineOffset === "0px", [
        frame.outlineStyle,
        frame.outlineOffset,
      ]);
    },
  },
  {
    name: "held states: hover brightens the edge, focus draws the ring; read-only and disabled are props, and the code says so",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const field = () => t.q("[data-canvas] input", stage);
      const frame = () => getComputedStyle(field().parentElement);
      const code = () => t.q("pre", stage).textContent;
      const next = () => t.qa('[aria-label="Next state"]', stage).find((b) => t.rect(b).width > 0);
      const step = async () => {
        await t.click(next());
        await t.move(2, 2);
        await t.wait(300);
      };
      const rest = frame().borderTopColor;
      await step();
      t.check("hover: the edge brightens", frame().borderTopColor !== rest && field().parentElement.getAttribute("data-force") === "hover", [
        rest,
        frame().borderTopColor,
      ]);
      t.check("the code says hover is held", /hover is held still/.test(code()));
      await step();
      t.check("focus: the ring", frame().outlineStyle === "solid");
      await step();
      t.check("read-only: it can't be changed, and the code says readOnly", field().readOnly && /^\s*readOnly$/m.test(code()));
      await step();
      t.check("disabled: it can't be used, and the code says disabled", field().disabled && /^\s*disabled$/m.test(code()));
      await step();
      t.check("rest: nothing held", !t.q("[data-canvas] [data-force]", stage) && !field().disabled && !field().readOnly);
    },
  },
  {
    name: "sizes: 32, 40 and 48px, a button's heights",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the input"]').find((d) => t.rect(d).width > 0);
      const heights = [];
      for (const size of ["Small", "Medium", "Large"]) {
        await t.click(t.qa('[aria-label="Size"] [role=radio]', dock).find((r) => r.getAttribute("aria-label") === size));
        await t.move(2, 2);
        await t.wait(250);
        heights.push(Math.round(t.rect(t.q("[data-canvas] input", stage).parentElement).height));
      }
      t.check("32, 40, 48", heights.join(",") === "32,40,48", heights);
    },
  },
  {
    name: "phones: three menus and the tools fit; what's typed is 16px, so the phone doesn't zoom",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the input"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("three menus and the tools", t.qa("button[aria-haspopup]", dock).length === 4 && !!t.q('[aria-label="Preview tools"]', dock));
      t.check(
        "16px text on a touch screen",
        getComputedStyle(t.q("[data-canvas] input", stage)).fontSize === "16px",
        getComputedStyle(t.q("[data-canvas] input", stage)).fontSize,
      );
      t.check("the field fits the stage", t.rect(t.q("[data-canvas] input", stage).parentElement).right <= t.rect(t.q("[data-canvas]", stage)).right);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
