// The Steps' page (/components/steps): still, with no prop that changes its look, so the stage is
// one fixed list with no dock; the rail's Narrow tool shows what its code responds to, the width
// of its space. Each run is a function that runs in the page with `t`, the helpers in
// scripts/test-behaviour.mjs.
const path = "/components/steps";

const cases = [
  {
    name: "no dock and an empty corner; the rail is Narrow and Reset; numbers beside titles, content on the titles' edge",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      stage.scrollIntoView({ block: "start", behavior: "instant" });
      await t.wait(200);
      t.check("no dock", !t.qa('[role=toolbar][aria-label="Configure the steps"]', stage).some((d) => t.rect(d).width > 0));
      t.check("no corner note", !t.q("[data-canvas] > [aria-live]", stage));
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: Narrow and Reset", rail.join(",") === "Narrow,Reset", rail);
      const steps = t.qa("[data-canvas] li", stage);
      const beside = steps.every((li) => {
        const n = t.rect(li.querySelector("span[aria-hidden]"));
        const title = t.rect(li.querySelector("h3"));
        return n.right < title.left && t.near(n.top + n.height / 2, title.top + title.height / 2, 1.5);
      });
      t.check("three steps, each number beside its title, centred on it", steps.length === 3 && beside);
      const code = t.rect(steps[0].querySelector(":scope > div:last-child > *"));
      t.check("the first step's command starts on its title's edge", t.near(code.left, t.rect(steps[0].querySelector("h3")).left, 1), code.left);
      t.check(
        "the numbers are hidden from screen readers; it's an ordered list",
        t.q("[data-canvas] ol", stage) && steps.every((li) => li.querySelector("span").getAttribute("aria-hidden") === "true"),
      );
    },
  },
  {
    name: "Narrow: in 320px the numbers stand above their titles and the corner says why; Reset puts it back",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      stage.scrollIntoView({ block: "start", behavior: "instant" });
      await t.wait(200);
      await t.click(t.qa('[aria-label="Narrow"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
      await t.wait(300);
      const list = t.rect(t.q("[data-canvas] ol", stage));
      t.check("320px wide, less its padding", list.width <= 320 && list.width >= 280, list.width);
      const steps = t.qa("[data-canvas] li", stage);
      const above = steps.every((li) => {
        const n = t.rect(li.querySelector("span[aria-hidden]"));
        const title = t.rect(li.querySelector("h3"));
        return n.bottom <= title.top && t.near(n.left, title.left, 1);
      });
      t.check("each number above its title, on the list's edge", above);
      t.check("the corner: Narrow", /^Narrow/.test(t.q("[data-canvas] > [aria-live]", stage)?.textContent ?? ""));
      await t.click(t.qa('[aria-label="Reset"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
      await t.wait(300);
      // Reset builds the preview afresh, so look the first step up again.
      const first = t.q("[data-canvas] li", stage);
      const n = t.rect(first.querySelector("span[aria-hidden]"));
      t.check("Reset: beside again, the corner empty", n.right < t.rect(first.querySelector("h3")).left && !t.q("[data-canvas] > [aria-live]", stage));
    },
  },
  {
    name: "a tall stage with no dock band: narrowed, the list fits under the corner, inside the stage",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const canvas = t.q("[data-canvas]", stage);
      t.check("512px tall", t.near(t.rect(canvas).height, 512, 1), t.rect(canvas).height);
      await t.click(t.qa('[aria-label="Narrow"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
      await t.wait(300);
      const list = t.rect(t.q("[data-canvas] ol", stage));
      const corner = t.rect(t.q("[data-canvas] > [aria-live]", stage));
      t.check("under the corner and above the stage's foot", list.top >= corner.bottom && list.bottom <= t.rect(canvas).bottom, [
        corner.bottom,
        list.top,
        list.bottom,
        t.rect(canvas).bottom,
      ]);
      await t.click(t.qa('[aria-label="Reset"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
    },
  },
  {
    name: "phones: a still picture, with no dock and no tools; the numbers stand above; nothing scrolls sideways",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      t.check("no dock", !t.qa("[role=toolbar]", stage).some((d) => t.rect(d).width > 0));
      const li = t.q("[data-canvas] li", stage);
      t.check("the number above its title", t.rect(li.querySelector("span[aria-hidden]")).bottom <= t.rect(li.querySelector("h3")).top);
      const list = t.rect(t.q("[data-canvas] ol", stage));
      t.check("the list fits the stage", list.bottom <= t.rect(t.q("[data-canvas]", stage)).bottom, list.bottom);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
