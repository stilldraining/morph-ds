// Code's page (/components/code): the dock is its tone; nothing moves and nothing can be
// pressed, so there's no rail. Each run is a function that runs in the page with `t`, the
// helpers in scripts/test-behaviour.mjs.
const path = "/components/code";

const cases = [
  {
    name: "the dock is Tone: Default, Brand and Secondary; no rail",
    path,
    run: async (t) => {
      const dockOf = (t) => t.qa('#preview [role=toolbar][aria-label="Configure the code"]').find((d) => t.rect(d).width > 0);
      const stage = t.q("#preview");
      const choices = t.qa("[role=radio]", dockOf(t)).map((r) => r.textContent.trim());
      t.check("Default, Brand and Secondary", choices.join(",") === "Default,Brand,Secondary", choices);
      t.check("no rail", !t.qa('[role=toolbar][aria-label="Preview tools"]', stage).some((r) => t.rect(r).width > 0));
    },
  },
  {
    name: "each tone colours the one lozenge differently, 20px high, and the code says the tone",
    path,
    run: async (t) => {
      const dockOf = (t) => t.qa('#preview [role=toolbar][aria-label="Configure the code"]').find((d) => t.rect(d).width > 0);
      const stage = t.q("#preview");
      const canvas = t.q("[data-canvas]", stage);
      const dock = dockOf(t);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const written = () => t.qa("pre", stage).at(-1).textContent;
      const seen = [];
      for (const label of ["Default", "Brand", "Secondary"]) {
        await t.click(t.qa("[role=radio]", dock).find((r) => r.textContent.trim() === label));
        await t.move(2, 2);
        await t.wait(250);
        const code = t.q("code", canvas);
        seen.push([label, getComputedStyle(code).color, Math.round(t.rect(code).height), written().includes(`tone="${label.toLowerCase()}"`)]);
      }
      t.check("three colours", new Set(seen.map((s) => s[1])).size === 3, seen);
      t.check(
        "20px high",
        seen.every((s) => s[2] === 20),
        seen,
      );
      t.check("the code names brand and secondary, and leaves the default out", !seen[0][3] && seen[1][3] && seen[2][3], seen);
    },
  },
  {
    name: "phones: the tone menu fits; nothing scrolls sideways",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const dockOf = (t) => t.qa('#preview [role=toolbar][aria-label="Configure the code"]').find((d) => t.rect(d).width > 0);
      const dock = dockOf(t);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
