// The Sidebar's page (/components/sidebar): a fixed host, a small app window, with the real shell
// inside and everything live. The dock is collapsible (Rail, Hidden, Never); collapsing is the
// window's own trigger, or Ctrl B while focus is in it, and moves only the window's sidebar, never
// the page's. Each run is a function that runs in the page with `t`, the helpers in
// scripts/test-behaviour.mjs.
const path = "/components/sidebar";

const cases = [
  {
    name: "the dock is Collapses to: Rail, Hidden and Never; the rail has slow and reduced motion, tap area and reset",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sidebar"]').find((d) => t.rect(d).width > 0);
      const choices = t.qa("[role=radio]", dock).map((r) => r.textContent.trim());
      t.check("Rail, Hidden and Never", choices.join(",") === "Rail,Hidden,Never", choices);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail's tools", rail.join(",") === "Slow motion,Reduced motion,Tap area,Reset", rail);
      const nav = t.q('nav[aria-label="Acme"]', stage);
      t.check(
        "the window's sidebar, 240px, with the current place marked",
        !!nav && t.near(t.rect(nav).width, 240, 1) && t.q('[aria-current="page"]', nav)?.textContent.includes("Inbox"),
      );
    },
  },
  {
    name: "Rail: the trigger folds the window's sidebar to 64px and back; the page's own sidebar doesn't move",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const nav = t.q('nav[aria-label="Acme"]', stage);
      const page = t.q('nav[aria-label="Library"]');
      const pageWidth = t.rect(page).width;
      nav.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const trigger = t.q('[aria-label="Collapse the sidebar"]', stage);
      await t.click(trigger);
      await t.wait(900);
      t.check("folded to the 64px rail", t.near(t.rect(nav).width, 64, 1), t.rect(nav).width);
      t.check("the page's sidebar is as it was", t.rect(page).width === pageWidth, [pageWidth, t.rect(page).width]);
      // Ctrl B, with focus on the window's trigger: the window's sidebar only.
      await t.press("b", { ctrl: true });
      await t.wait(900);
      t.check("Ctrl B in the window expands it again", t.near(t.rect(nav).width, 240, 1), t.rect(nav).width);
      t.check("and still leaves the page's sidebar alone", t.rect(page).width === pageWidth, t.rect(page).width);
    },
  },
  {
    name: "Ctrl B outside the window moves the page's sidebar, not the window's",
    path,
    run: async (t) => {
      const nav = t.q('#preview nav[aria-label="Acme"]');
      const page = t.q('nav[aria-label="Library"]');
      document.activeElement?.blur();
      document.body.focus();
      await t.press("b", { ctrl: true });
      await t.wait(800);
      t.check("the page's sidebar hides", t.rect(page).width <= 8, t.rect(page).width);
      t.check("the window's stays open", t.near(t.rect(nav).width, 240, 1), t.rect(nav).width);
      await t.press("b", { ctrl: true });
      await t.wait(800);
      t.check("and comes back", t.rect(page).width === 240, t.rect(page).width);
    },
  },
  {
    name: "Hidden leaves an 8px sliver; Never has no trigger, and the code says so",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sidebar"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const written = () => t.qa("pre", stage).at(-1).textContent;
      const nav = () => t.q('nav[aria-label="Acme"]', stage);
      await t.click(t.qa("[role=radio]", dock).find((r) => r.textContent.trim() === "Hidden"));
      await t.move(2, 2);
      await t.wait(300);
      t.check("the code says offcanvas", /collapsible="offcanvas"/.test(written()));
      const trigger = t.q('[aria-label="Collapse the sidebar"]', stage);
      trigger.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(trigger);
      await t.wait(900);
      t.check("hidden to an 8px sliver", t.near(t.rect(nav()).width, 8, 1), t.rect(nav()).width);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(t.qa("[role=radio]", dock).find((r) => r.textContent.trim() === "Never"));
      await t.move(2, 2);
      await t.wait(900);
      t.check("Never: open, and no trigger", t.near(t.rect(nav()).width, 240, 1) && !t.q('button[aria-label$="the sidebar"]', stage), t.rect(nav()).width);
      t.check("the code says none and has no SidebarTrigger", /collapsible="none"/.test(written()) && !/SidebarTrigger/.test(written()));
    },
  },
  {
    name: "live: choosing Calendar moves the fill and the title; Projects opens its pages at Website",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const nav = t.q('nav[aria-label="Acme"]', stage);
      nav.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(t.qa("button", nav).find((b) => b.textContent.trim() === "Calendar"));
      await t.wait(600);
      t.check("Calendar is current", t.q('[aria-current="page"]', nav)?.textContent.trim() === "Calendar");
      t.check("and titles the window", t.q("main h2", stage)?.textContent === "Calendar", t.q("main h2", stage)?.textContent);
      await t.click(t.qa("button", nav).find((b) => b.textContent.trim() === "Projects"));
      await t.wait(700);
      t.check("Projects opens at Website", t.q('[aria-current="page"]', nav)?.textContent.trim() === "Website" && t.q('[aria-expanded="true"]', nav));
    },
  },
  {
    name: "phones: no dock choice, the corner says why; the trigger opens the sheet; nothing scrolls sideways",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      stage.scrollIntoView({ block: "start", behavior: "instant" });
      await t.wait(200);
      t.check("the corner: on phones, a bottom sheet", /On phones/.test(t.q("[data-canvas] > [aria-live]", stage)?.textContent ?? ""));
      const open = t.q('[aria-label="Open navigation"]', stage);
      t.check("the window's trigger opens navigation", !!open);
      await t.click(open);
      await t.wait(900);
      const sheet = t.qa('[role=dialog] nav[aria-label="Acme"]').find((n) => t.rect(n).width > 0);
      t.check("as a sheet", !!sheet);
      await t.press("Escape");
      await t.wait(700);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
