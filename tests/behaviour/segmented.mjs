// The segmented control (components/ui/segmented-control.tsx) on its bench, app/test/segmented.
// Each run is a function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/test/segmented";

const cases = [
  {
    name: "a named radio group, the size of a control",
    path,
    run: async (t) => {
      const group = (name) => t.q(`[role=radiogroup][aria-label="${name}"]`);
      t.check("each control is a named radio group", ["Size", "Package manager", "Align", "Off", "Wide", "Plain"].every((n) => !!group(n)));
      const radios = t.qa("[role=radio]", group("Size"));
      t.check("its options are radios, the chosen one checked", radios.length === 3 && radios.map((r) => r.getAttribute("aria-checked")).join() === "false,true,false", radios.map((r) => r.getAttribute("aria-checked")));
      t.check("a short label is read out in full", radios[0].getAttribute("aria-label") === "Small");
      t.check("an icon-only option is read out by its label", t.qa("[role=radio]", group("Align"))[1].getAttribute("aria-label") === "Centre");
      t.check("heights: sm 32, md 40, lg 48", [group("Size"), group("Package manager"), group("Align")].map((g) => Math.round(t.rect(g).height)).join() === "32,40,48", [group("Size"), group("Package manager"), group("Align")].map((g) => t.rect(g).height));
      t.check("plain drops the track, 4px shorter", Math.round(t.rect(group("Plain")).height) === 28, t.rect(group("Plain")).height);
      const wide = t.qa("[role=radio]", group("Wide")).map((r) => Math.round(t.rect(r).width));
      t.check("full width splits it equally", new Set(wide).size === 1 && t.near(t.rect(group("Wide")).width, 320), wide);
      const sq = t.rect(t.qa("[role=radio]", group("Size"))[0]);
      t.check("a single letter sits in a square", Math.round(sq.width) === Math.round(sq.height), sq);
    },
  },
  {
    name: "keys: Tab lands on the chosen one, arrows move and choose, skipping what's off",
    path,
    run: async (t) => {
      t.q("#before").focus();
      await t.press("Tab");
      t.check("Tab lands on the chosen option", document.activeElement?.getAttribute("aria-label") === "Medium", t.active());
      await t.press("ArrowRight");
      t.check("→ moves and chooses", document.activeElement?.getAttribute("aria-label") === "Large" && t.q("#size").textContent === "l", [t.active(), t.q("#size").textContent]);
      await t.press("ArrowRight");
      t.check("and wraps round", document.activeElement?.getAttribute("aria-label") === "Small" && t.q("#size").textContent === "s", [t.active(), t.q("#size").textContent]);
      await t.press("ArrowLeft");
      t.check("← goes back", t.q("#size").textContent === "l");
      await t.press("Tab");
      const pmGroup = t.q('[role=radiogroup][aria-label="Package manager"]');
      t.check("Tab leaves the group for the next one, landing on its chosen option", pmGroup.contains(document.activeElement) && document.activeElement.textContent === "npm", t.active());
      await t.press("ArrowRight");
      t.check("an option that's off is skipped", t.q("#pm").textContent === "bun", t.q("#pm").textContent);
      const yarn = t.byText("[role=radio]", "yarn", pmGroup);
      t.check("and is marked off", yarn.hasAttribute("disabled") || yarn.getAttribute("aria-disabled") === "true" || yarn.hasAttribute("data-disabled"));
      await t.click(yarn);
      t.check("clicking it does nothing", t.q("#pm").textContent === "bun");
    },
  },
  {
    name: "clicks choose; the pill travels; a control that's off can't be used",
    path,
    run: async (t) => {
      const group = t.q('[role=radiogroup][aria-label="Size"]');
      const pill = () => t.q("[aria-hidden=true].absolute", group);
      const from = t.rect(pill()).left;
      t.click(t.qa("[role=radio]", group)[2]);
      const xs = [];
      const end = performance.now() + 500;
      while (performance.now() < end) {
        await t.frame();
        if (pill()) xs.push(Math.round(t.rect(pill()).left));
      }
      const to = t.rect(t.qa("[role=radio]", group)[2]).left;
      t.check("a click chooses", t.q("#size").textContent === "l");
      t.check("the pill travels there, through the space between", xs.some((x) => x > from + 2 && x < to - 2) && t.near(xs.at(-1), to, 1), [Math.round(from), xs.slice(0, 6), Math.round(to)]);
      const off = t.q('[role=radiogroup][aria-label="Off"]');
      await t.click(t.qa("[role=radio]", off)[0]);
      t.check("a control that's off can't be changed", t.qa("[role=radio]", off)[1].getAttribute("aria-checked") === "true");
      t.check("and is out of the tab order", t.qa("[role=radio]", off).every((r) => r.tabIndex === -1 || r.disabled), t.qa("[role=radio]", off).map((r) => r.tabIndex));
    },
  },
  {
    name: "reduced motion: the pill jumps",
    path,
    reduce: true,
    run: async (t) => {
      const group = t.q('[role=radiogroup][aria-label="Size"]');
      const pill = () => t.q("[aria-hidden=true].absolute", group);
      const from = t.rect(pill()).left;
      t.click(t.qa("[role=radio]", group)[2]);
      const xs = [];
      const end = performance.now() + 400;
      while (performance.now() < end) {
        await t.frame();
        if (pill()) xs.push(Math.round(t.rect(pill()).left));
      }
      const to = t.rect(t.qa("[role=radio]", group)[2]).left;
      t.check("no frame in between", xs.every((x) => t.near(x, from, 1) || t.near(x, to, 1)), xs.slice(0, 6));
    },
  },
];

export default cases;
