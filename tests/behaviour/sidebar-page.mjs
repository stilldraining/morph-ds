// The Sidebar's page (/components/sidebar): a fixed host, a small app window, with the real shell
// inside and everything live. The dock is Open or Closed, then one switch for the setting that
// matters in that state: Open, Persistent; Closed, Show icons. It opens Open. Each click does one
// thing; pointing moves nothing. The window's own trigger, or Ctrl B while focus is in it, changes the
// state too, and the dock follows; they move only the window's sidebar, never the page's. Each run
// is a function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/sidebar";

const cases = [
  {
    name: "the dock: Open and Closed, Open chosen, then the Persistent switch, off; the rail has slow and reduced motion, tap area and reset",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sidebar"]').find((d) => t.rect(d).width > 0);
      const words = t.qa("[role=radio]", dock).map((r) => r.textContent.trim());
      t.check("the state: Open and Closed", words.join(",") === "Open,Closed", words);
      t.check("Open chosen", t.q('[role=radio][aria-checked="true"]', dock)?.textContent.trim() === "Open");
      const live = t.qa("[role=switch]", dock).filter((s) => !s.closest("[inert]"));
      t.check(
        "one switch to use: Persistent, off",
        live.length === 1 && live[0].textContent.trim() === "Persistent" && live[0].getAttribute("aria-checked") === "false",
        live.map((s) => s.textContent.trim()),
      );
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail's tools", rail.join(",") === "Slow motion,Reduced motion,Tap area,Reset", rail);
      const nav = t.q('nav[aria-label="Acme"]', stage);
      t.check(
        "the window's whole sidebar, 240px, with the current place marked",
        !!nav && t.near(t.rect(nav).width, 240, 1) && t.q('[aria-current="page"]', nav)?.textContent.includes("Inbox"),
      );
    },
  },
  {
    name: "the window's trigger collapses it and expands it again, and the dock follows; the page's own sidebar doesn't move",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sidebar"]').find((d) => t.rect(d).width > 0);
      const chosen = () => t.q('[role=radio][aria-checked="true"]', dock)?.textContent.trim();
      const nav = t.q('nav[aria-label="Acme"]', stage);
      const page = t.q('nav[aria-label="Library"]');
      const pageWidth = t.rect(page).width;
      nav.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(t.q('[aria-label="Collapse the sidebar"]', stage));
      await t.wait(900);
      t.check("collapsed: Hidden, the 8px edge", t.near(t.rect(nav).width, 8, 1), t.rect(nav).width);
      t.check("the dock says Closed", chosen() === "Closed", chosen());
      t.check("the page's sidebar is as it was", t.rect(page).width === pageWidth, [pageWidth, t.rect(page).width]);
      // Ctrl B, with focus on the window's trigger: the window's sidebar only.
      await t.press("b", { ctrl: true });
      await t.wait(900);
      t.check("Ctrl B in the window expands it again, and the dock says so", t.near(t.rect(nav).width, 240, 1) && chosen() === "Open", [
        t.rect(nav).width,
        chosen(),
      ]);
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
    name: "pointing moves nothing; Closed just closes it (hidden); Show icons turns it into the rail and back; Persistent removes the trigger, and Closed turns it off; the dock keeps its width; the code says each",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sidebar"]').find((d) => t.rect(d).width > 0);
      const width = t.rect(dock).width;
      const written = () => t.qa("pre", stage).at(-1).textContent;
      const nav = () => t.q('nav[aria-label="Acme"]', stage);
      const state = (word) => t.qa("[role=radio]", dock).find((r) => r.textContent.trim() === word);
      const toggle = (k) => t.q(`[role=switch][data-toggle="${k}"]`, dock);
      const usable = (k) => !toggle(k).closest("[inert]") && toggle(k).matches(":not([inert])");
      const chosen = () => t.q('[role=radio][aria-checked="true"]', dock)?.textContent.trim();
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const r = t.rect(state("Closed"));
      await t.move(r.left + r.width / 2, r.top + r.height / 2);
      await t.wait(400);
      t.check("pointing at Closed doesn't move the window", t.near(t.rect(nav()).width, 240, 1), t.rect(nav()).width);
      await t.click(state("Closed"));
      await t.move(2, 2);
      await t.wait(900);
      t.check("Closed: the 8px edge", chosen() === "Closed" && t.near(t.rect(nav()).width, 8, 1), [chosen(), t.rect(nav()).width]);
      t.check(
        "its switch is Show icons, off, and Persistent's is put away",
        usable("fold") && !usable("persist") && toggle("fold").getAttribute("aria-checked") === "false",
      );
      t.check("the code: offcanvas, starting closed", /collapsible="offcanvas"/.test(written()) && /defaultOpen=\{false\}/.test(written()));
      await t.click(toggle("fold"));
      await t.move(2, 2);
      await t.wait(900);
      t.check(
        "Show icons on: still closed, now the 64px rail",
        chosen() === "Closed" && t.near(t.rect(nav()).width, 64, 1) && toggle("fold").getAttribute("aria-checked") === "true",
        [chosen(), t.rect(nav()).width],
      );
      t.check("the code: the default, icon", !/collapsible=/.test(written()) && /defaultOpen=\{false\}/.test(written()));
      await t.click(toggle("fold"));
      await t.move(2, 2);
      await t.wait(900);
      t.check("Show icons off: hidden again", t.near(t.rect(nav()).width, 8, 1), t.rect(nav()).width);
      await t.click(state("Open"));
      await t.move(2, 2);
      await t.wait(900);
      await t.click(toggle("persist"));
      await t.move(2, 2);
      await t.wait(900);
      t.check(
        "Persistent on: open, and no trigger",
        chosen() === "Open" &&
          t.near(t.rect(nav()).width, 240, 1) &&
          !t.q('button[aria-label$="the sidebar"]', stage) &&
          toggle("persist").getAttribute("aria-checked") === "true",
        [chosen(), t.rect(nav()).width],
      );
      t.check("the code says none and has no SidebarTrigger", /collapsible="none"/.test(written()) && !/SidebarTrigger/.test(written()));
      await t.click(state("Closed"));
      await t.move(2, 2);
      await t.wait(900);
      t.check(
        "Closed from Persistent: it closes, and Persistent is off",
        chosen() === "Closed" && t.near(t.rect(nav()).width, 8, 1) && toggle("persist").getAttribute("aria-checked") === "false",
        [chosen(), t.rect(nav()).width],
      );
      t.check("the dock never changed width", t.near(t.rect(dock).width, width, 0.5), [width, t.rect(dock).width]);
    },
  },
  {
    name: "collapsing has no flash of the new width; Show icons keeps the place and the state; Reset brings back the start",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sidebar"]').find((d) => t.rect(d).width > 0);
      const nav = () => t.q('nav[aria-label="Acme"]', stage);
      const chosen = () => t.q('[role=radio][aria-checked="true"]', dock)?.textContent.trim();
      nav().scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(t.qa("button", nav()).find((b) => b.textContent.trim() === "Calendar"));
      await t.wait(500);
      // Collapse from open, sampling every frame: the width only ever narrows from 240 to the 8px edge.
      const widths = [];
      t.q('[aria-label="Collapse the sidebar"]', stage).click();
      const t0 = performance.now();
      while (performance.now() - t0 < 1200) {
        widths.push(Math.round(nav().getBoundingClientRect().width));
        await new Promise((r) => requestAnimationFrame(r));
      }
      const narrowing = widths.every((w, i) => i === 0 || w <= widths[i - 1]);
      t.check("collapsing only narrows, no jump to the end first", narrowing && widths[0] > 200 && widths.at(-1) === 8, [
        widths.length,
        ...widths.slice(0, 4),
        widths.at(-1),
      ]);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(150);
      await t.click(t.q('[role=switch][data-toggle="fold"]', dock));
      await t.move(2, 2);
      await t.wait(900);
      t.check("Show icons: still closed, now the 64px rail", t.near(t.rect(nav()).width, 64, 1) && chosen() === "Closed", t.rect(nav()).width);
      t.check("and the place chosen is kept", t.q('[aria-current="page"]', nav())?.textContent.trim() === "Calendar");
      const reset = t.q('[role=toolbar][aria-label="Preview tools"] button[aria-label="Reset"]', stage);
      reset.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(150);
      await t.click(reset);
      await t.move(2, 2);
      await t.wait(600);
      t.check(
        "Reset: the whole sidebar again, Open, not persistent, Show icons off, at Inbox",
        // Inbox's text holds its count too ("Inbox3").
        t.near(t.rect(nav()).width, 240, 1) &&
          chosen() === "Open" &&
          t.q('[role=switch][data-toggle="persist"]', dock).getAttribute("aria-checked") === "false" &&
          t.q('[role=switch][data-toggle="fold"]', dock).getAttribute("aria-checked") === "false" &&
          t.q('[aria-current="page"]', nav())?.textContent.startsWith("Inbox"),
        [t.rect(nav()).width, chosen()],
      );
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
