// The sidebar's rail (components/ui/sidebar.tsx) on its bench, app/test/sidebar: where it
// uses the tooltip. Each run is a function that runs in the page with `t`, the helpers in
// scripts/test-behaviour.mjs.
const path = "/test/sidebar";

const cases = [
  {
    name: "folded to the rail, each icon names itself in a tooltip; open, they don't",
    path,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Bench"]');
      const shown = (text) => t.qa("[role=tooltip]").find((e) => e.textContent.startsWith(text) && t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0);
      const inbox = () => t.qa("a", nav).find((a) => a.textContent.includes("Inbox"));
      let r = t.rect(inbox());
      await t.move(r.left + 20, r.top + r.height / 2);
      await t.wait(900);
      t.check("open, an item shows no tooltip: its label is in view", !shown("Inbox"));
      await t.move(700, 500);
      document.body.focus();
      await t.press("b", { ctrl: true });
      await t.wait(700);
      t.check("Ctrl B folds it to the 64px rail", t.near(t.rect(nav).width, 64, 2), t.rect(nav).width);
      r = t.rect(inbox());
      await t.move(r.left + r.width / 2, r.top + r.height / 2);
      const tip = await t.until(() => shown("Inbox"), 1500);
      await t.wait(250);
      t.check("folded, its icon names it in a tooltip to its right", !!tip && t.rect(tip).left > r.right, tip && [t.rect(tip).left, r.right]);
      const home = t.rect(t.qa("a", nav).find((a) => a.textContent.includes("Home")));
      await t.move(home.left + home.width / 2, home.top + home.height / 2);
      const next = await t.until(() => shown("Home") && t.look(shown("Home")), 600);
      t.check("moving down the rail, the next shows at once", !!next && next.opacity === 1, next);
    },
  },
  {
    name: "tablets: left to itself, it starts in the rail, and Ctrl B opens it",
    path,
    width: 900,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Bench"]');
      t.check("it starts in the 64px rail", t.near(t.rect(nav).width, 64, 2), t.rect(nav).width);
      document.body.focus();
      await t.press("b", { ctrl: true });
      await t.wait(700);
      t.check("Ctrl B opens the whole sidebar", t.near(t.rect(nav).width, 240, 2), t.rect(nav).width);
    },
  },
];

export default cases;
