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
      const page = t.q('nav[aria-label="Docs"]');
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
    name: "tablets: the window's sidebar follows the dock, as on laptops, and the dock follows its trigger",
    path,
    width: 900,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sidebar"]').find((d) => t.rect(d).width > 0);
      const radio = (word) => t.qa("[role=radio]", dock).find((r) => r.textContent.trim() === word);
      const chosen = () => t.q('[role=radio][aria-checked="true"]', dock)?.textContent.trim();
      const nav = t.q('nav[aria-label="Acme"]', stage);
      nav.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      t.check("it opens Open: the whole sidebar, 240px", chosen() === "Open" && t.near(t.rect(nav).width, 240, 1), [chosen(), t.rect(nav).width]);
      await t.click(radio("Closed"));
      await t.wait(900);
      t.check("Closed hides it: the 8px edge", t.near(t.rect(nav).width, 8, 1), t.rect(nav).width);
      await t.click(radio("Open"));
      await t.wait(900);
      t.check("Open brings it back", t.near(t.rect(nav).width, 240, 1), t.rect(nav).width);
      await t.click(t.q('[aria-label="Collapse the sidebar"]', stage));
      await t.wait(900);
      t.check("its trigger closes it, and the dock says Closed", t.near(t.rect(nav).width, 8, 1) && chosen() === "Closed", [t.rect(nav).width, chosen()]);
    },
  },
  {
    name: "hiding: the content slides out with the edge, clipped by it, without fading; it comes back the same way",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const nav = t.q('nav[aria-label="Acme"]', stage);
      const content = nav.firstElementChild;
      nav.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      // The content's right side rides the edge, reaching all the way out as the edge reaches its 8px
      // sliver: at a width w its right side sits (w - 8) / 232 of the way across 240px.
      const glued = () => {
        const w = t.rect(nav).width;
        return Math.abs(t.rect(content).right - (t.rect(nav).left + ((w - 8) / 232) * 240)) <= 2;
      };
      const partway = () => t.rect(nav).width > 60 && t.rect(nav).width < 200;
      await t.click(t.q('[aria-label="Collapse the sidebar"]', stage));
      await t.until(partway, 600);
      const mid = { width: t.rect(nav).width, x: t.look(content).x, opacity: t.look(content).opacity };
      t.check("partway, it's still fully there and moving", mid.opacity === 1 && partway() && mid.x < -10, mid);
      t.check("its right side travels with the edge", glued(), [t.rect(content).right, t.rect(nav).left, t.rect(nav).width]);
      await t.wait(900);
      t.check("closed: the 8px edge, the content out of sight", t.near(t.rect(nav).width, 8, 1) && t.rect(content).right <= t.rect(nav).left + 1, [
        t.rect(nav).width,
        t.rect(content).right,
      ]);
      await t.click(t.q('[aria-label="Expand the sidebar"]', stage));
      await t.until(partway, 600);
      t.check("opening, it slides back in with the edge, fully there", t.look(content).opacity === 1 && glued() && partway(), [
        t.rect(nav).width,
        t.look(content).opacity,
      ]);
      await t.wait(900);
      t.check("open again: 240px", t.near(t.rect(nav).width, 240, 1), t.rect(nav).width);
    },
  },
  {
    name: "Ctrl B outside the window moves the page's sidebar, not the window's",
    path,
    run: async (t) => {
      const nav = t.q('#preview nav[aria-label="Acme"]');
      const page = t.q('nav[aria-label="Docs"]');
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
    name: "live: choosing Calendar moves the fill and the title; Projects is a place of its own, with nothing under it",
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
      t.check("Projects is current", t.q('[aria-current="page"]', nav)?.textContent.trim() === "Projects");
      t.check("no place has pages under it", !t.q("[aria-expanded]", nav) && t.qa("li li", nav).length === 0);
    },
  },
  {
    name: "the current page's fill crossfades: from Inbox to Settings it fades out on one and in on the other, never crossing the gap",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const nav = t.q('nav[aria-label="Acme"]', stage);
      nav.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const fills = () => t.qa("span.bg-lift-hover[aria-hidden]", nav);
      const row = (name) => t.qa("button", nav).find((b) => b.textContent.trim().startsWith(name));
      const inside = (fill, name) => {
        const f = t.rect(fill);
        const r = t.rect(row(name));
        return f.top >= r.top - 1 && f.bottom <= r.bottom + 1;
      };
      t.check("one fill, on Inbox", fills().length === 1 && inside(fills()[0], "Inbox"));
      // Every frame for a while: where each fill is and how opaque.
      const frames = [];
      const watch = (async () => {
        const end = performance.now() + 400;
        while (performance.now() < end) {
          frames.push(fills().map((f) => ({ inbox: inside(f, "Inbox"), settings: inside(f, "Settings"), opacity: t.look(f).opacity })));
          await new Promise(requestAnimationFrame);
        }
      })();
      await t.click(row("Settings"));
      await watch;
      t.check(
        "every frame, each fill sits in Inbox's row or Settings', never between",
        frames.every((fs) => fs.every((f) => f.inbox || f.settings)),
        frames.slice(0, 8),
      );
      t.check(
        "and for a moment both show, partway faded",
        frames.some((fs) => fs.length === 2 && fs.some((f) => f.opacity > 0 && f.opacity < 1)),
        frames.map((fs) => fs.map((f) => (f.inbox ? "I" : "S") + f.opacity.toFixed(2)).join(" ")).slice(0, 14),
      );
      await t.wait(500);
      t.check("then one fill, on Settings, fully there", fills().length === 1 && inside(fills()[0], "Settings") && t.look(fills()[0]).opacity === 1);
    },
  },
  {
    name: "the footer's line shows only while places are hidden under it: at the top of a long list, not at its end",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const nav = t.q('nav[aria-label="Acme"]', stage);
      nav.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(300);
      const middle = t.q(".overflow-y-auto", nav);
      const footer = middle.nextElementSibling;
      const line = () => getComputedStyle(footer).borderTopColor;
      const clear = (c) => c === "transparent" || c.endsWith(", 0)");
      t.check("the list is longer than the window, so it scrolls", middle.scrollHeight > middle.clientHeight + 8, [middle.scrollHeight, middle.clientHeight]);
      t.check("at the top, places are hidden under the footer: its line shows", !clear(line()), line());
      middle.scrollTop = middle.scrollHeight;
      await t.wait(400);
      t.check("scrolled to the end, nothing is hidden: the line is gone", clear(line()), line());
      middle.scrollTop = 0;
      await t.wait(400);
      t.check("and back at the top, it shows again", !clear(line()), line());
    },
  },
  {
    name: "Tap area: places keep their 32px height, and each whole row is outlined as its tap area",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const nav = t.q('nav[aria-label="Acme"]', stage);
      const rows = () => t.qa(".touch-row", nav);
      const heights = () => rows().map((r) => Math.round(t.rect(r).height));
      const before = heights();
      await t.click(t.q('[role=toolbar][aria-label="Preview tools"] button[aria-label="Tap area"]', stage));
      await t.wait(300);
      t.check("every place is still 32px", heights().every((h, i) => h === 32 && h === before[i]), heights());
      t.check("each row is outlined", rows().every((r) => getComputedStyle(r).outlineStyle === "dashed"), rows().map((r) => getComputedStyle(r).outlineStyle));
      await t.click(t.q('[role=toolbar][aria-label="Preview tools"] button[aria-label="Reset"]', stage));
    },
  },
  {
    name: "closed, Show icons: the icons slide in and the fill fades in after; off, the rail leaves as a rail, its labels never showing",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the sidebar"]').find((d) => t.rect(d).width > 0);
      const nav = () => t.q('nav[aria-label="Acme"]', stage);
      const state = (word) => t.qa("[role=radio]", dock).find((r) => r.textContent.trim() === word);
      const toggle = (k) => t.q(`[role=switch][data-toggle="${k}"]`, dock);
      const fill = () => t.q("span.bg-lift-hover[aria-hidden]", nav());
      const labels = () => t.qa(".touch-row > span.truncate", nav());
      // Every frame for a while: the sidebar's width, the fill's opacity and the most visible label's.
      const watch = async (ms) => {
        const frames = [];
        const end = performance.now() + ms;
        while (performance.now() < end) {
          frames.push({
            at: performance.now(),
            width: t.rect(nav()).width,
            fill: fill() ? t.seen(fill()) : 0,
            fillWidth: fill() ? t.rect(fill()).width : 0,
            label: Math.max(...labels().map((l) => t.look(l).opacity)),
          });
          await new Promise(requestAnimationFrame);
        }
        return frames;
      };
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(state("Closed"));
      await t.move(2, 2);
      await t.wait(900);
      const on = watch(1400);
      const clicked = performance.now();
      await t.click(toggle("fold"));
      await t.move(2, 2);
      const opening = await on;
      const moving = opening.filter((f) => f.width > 10 && f.width < 58);
      t.check("while the rail slides in, the fill stays out of sight", moving.length > 2 && moving.every((f) => f.fill === 0), moving.slice(0, 6));
      // The first frame it shows again, after going out of sight as the rail started to arrive.
      const gone = opening.findIndex((f) => f.at > clicked && f.fill === 0);
      const first = opening.slice(gone).find((f) => f.fill > 0);
      t.check("then it fades in as the rail arrives, without waiting for the last pixel", !!first && first.width > 60 && first.at - clicked < 450, first && [first.width, Math.round(first.at - clicked)]);
      t.check("it fades, through several frames, to full", opening.at(-1).fill === 1 && opening.filter((f) => f.fill > 0 && f.fill < 1).length >= 3, opening.filter((f) => f.fill > 0 && f.fill < 1).length);
      t.check("in the rail the fill is a 32px square, centred on its icon", t.near(opening.at(-1).fillWidth, 32, 1), opening.at(-1).fillWidth);
      // Counted only once the sidebar is past its 8px edge: before that, everything in it is out of sight.
      const seen = opening.filter((f) => f.width > 9);
      t.check("no label shows at any point", seen.every((f) => f.label === 0), seen.map((f) => f.label).filter((o) => o > 0).slice(0, 6));
      const off = watch(1100);
      await t.click(toggle("fold"));
      await t.move(2, 2);
      const leaving = await off;
      t.check("Show icons off: it hides to the 8px edge", t.near(t.rect(nav()).width, 8, 1), t.rect(nav()).width);
      t.check("and no label shows while it leaves: it goes as a rail", leaving.every((f) => f.label === 0), leaving.map((f) => f.label).filter((o) => o > 0).slice(0, 6));
      t.check("its fill keeps the rail's shape as it leaves, never a full row", leaving.every((f) => f.fillWidth <= 33), Math.max(...leaving.map((f) => f.fillWidth)));
      await t.click(t.q('[role=toolbar][aria-label="Preview tools"] button[aria-label="Reset"]', stage));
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
