// The toast (components/ui/toast.tsx) on its bench, app/test/toast. Each run is a function
// that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs; it can't use
// anything from this file, so each one finds its toasts itself.
const path = "/test/toast";

const cases = [
  {
    name: "arrives from the bottom edge, bottom right, read out politely, and leaves on time",
    path,
    run: async (t) => {
      const find = (text) => t.qa("[data-toast]").find((e) => e.textContent.includes(text) && !e.hasAttribute("data-ending-style"));
      t.click(t.byText("button", "Plain"));
      const frames = [];
      const end = performance.now() + 500;
      while (performance.now() < end) {
        await t.frame();
        const el = find("Link copied");
        if (el) frames.push(t.look(el));
      }
      t.check("it rises into place", frames.length > 2 && frames[0].y > frames.at(-1).y + 4 && frames[0].opacity < 1, frames.slice(0, 3));
      const el = find("Link copied");
      await t.wait(400);
      const settled = t.rect(el);
      // The gutter is 32px from lg up (16 on phones, 24 from sm).
      t.check("bottom right, at the gutter, 360 wide", settled.width === 360 && t.near(innerWidth - settled.right, 32, 1) && t.near(innerHeight - settled.bottom, 32, 1), [settled.width, innerWidth - settled.right, innerHeight - settled.bottom]);
      const region = el.closest("[aria-live]");
      t.check("inside a polite live region named with its key", region?.getAttribute("aria-live") === "polite" && /F8/.test(region.getAttribute("aria-label") ?? ""), region?.getAttribute("aria-label"));
      t.check("named by its title", document.getElementById(el.getAttribute("aria-labelledby") ?? "")?.textContent === "Link copied");
      t.click(t.byText("button", "Error"));
      await t.wait(3500);
      t.check("still there at 4s", !!find("Link copied"));
      await t.until(() => !find("Link copied"), 2500);
      t.check("gone soon after 5s", !find("Link copied"));
      t.check("an error stays", !!find("Couldn't upload"));
      const announced = t.qa("[aria-live=assertive], [role=alert]").some((e) => e.textContent.includes("Couldn't upload"));
      t.check("an error is read out at once (assertive)", announced);
    },
  },
  {
    name: "its action, its close button, Esc and F8",
    path,
    run: async (t) => {
      const find = (text) => t.qa("[data-toast]").find((e) => e.textContent.includes(text) && !e.hasAttribute("data-ending-style"));
      await t.click(t.byText("button", "With action"));
      await t.wait(400);
      await t.click(t.byText("button", "Undo", find("Moved 3 files")));
      await t.until(() => !find("Moved 3 files"), 1500);
      t.check("the action runs, and the toast closes", t.q("#chosen").textContent === "Undo" && !find("Moved 3 files"));
      await t.click(t.byText("button", "Warning"));
      await t.wait(400);
      await t.click(t.q('[aria-label="Close"]', find("Storage almost full")));
      await t.until(() => !find("Storage almost full"), 1500);
      t.check("the close button closes it", !find("Storage almost full"));
      const plain = t.byText("button", "Success");
      await t.click(plain);
      await t.wait(400);
      plain.focus();
      await t.press("F8");
      t.check("F8 moves focus to the newest toast", find("Saved")?.contains(document.activeElement), t.active());
      await t.press("Escape");
      await t.until(() => !find("Saved"), 1500);
      t.check("Esc closes the focused one", !find("Saved"));
      t.check("and focus goes back to where it was before F8", document.activeElement === plain, t.active());
      await t.click(t.byText("button", "Plain"));
      await t.click(t.byText("button", "Warning"));
      await t.wait(400);
      await t.press("F8");
      const newest = document.activeElement;
      for (let i = 0; i < 4 && !find("Link copied")?.contains(document.activeElement); i++) await t.press("Tab", { shift: true });
      t.check("Shift+Tab moves back to the older toast", !!find("Link copied")?.contains(document.activeElement), t.active());
      newest.focus();
      await t.press("Escape");
      await t.wait(300);
      t.check("with another toast showing, focus moves to it", !!find("Link copied")?.contains(document.activeElement), t.active());
    },
  },
  {
    name: "a deck: three shown, peeking; opening into a list pauses them",
    path,
    run: async (t) => {
      const live = () => t.qa("[data-toast]").filter((e) => !e.hasAttribute("data-ending-style"));
      await t.click(t.byText("button", "Five"));
      await t.wait(900);
      const all = live();
      const byText = (n) => all.find((e) => e.textContent.includes(n));
      const [front, second, third, fourth] = ["Five", "Four", "Three", "Two"].map(byText);
      t.check("the newest in front", t.look(front).scale === 1 && t.look(front).y === 0, t.look(front));
      t.check("the next 12px up and 5% smaller", t.near(t.look(second).y, -12) && t.near(t.look(second).scale, 0.95, 0.01), t.look(second));
      t.check("then 24px up, 10% smaller", t.near(t.look(third).y, -24) && t.near(t.look(third).scale, 0.9, 0.01), t.look(third));
      t.check("the fourth waits, hidden and out of reach", t.look(fourth).opacity === 0 && fourth.inert, t.look(fourth));
      const r = t.rect(front);
      await t.move(r.left + 40, r.top + 10);
      await t.wait(700);
      const gaps = [front, second, third].map((e) => t.rect(e)).sort((a, b) => b.top - a.top);
      t.check("pointing opens it into a list, 8px apart", t.near(gaps[0].top - gaps[1].bottom, 8, 1) && t.near(gaps[1].top - gaps[2].bottom, 8, 1), [gaps[0].top - gaps[1].bottom, gaps[1].top - gaps[2].bottom]);
      await t.wait(5200);
      t.check("while open, nothing times out", live().length === 5, live().length);
      await t.move(5, 5);
      await t.until(() => live().length === 0, 7000);
      t.check("left alone, they go", live().length === 0, live().length);
    },
  },
  {
    name: "swiping: a short drag springs back, a long one carries it off",
    path,
    run: async (t) => {
      const find = (text) => t.qa("[data-toast]").find((e) => e.textContent.includes(text) && !e.hasAttribute("data-ending-style"));
      await t.click(t.byText("button", "Warning"));
      await t.wait(500);
      let r = t.rect(find("Storage almost full"));
      await t.drag(r.left + 60, r.top + r.height / 2, 20, 0);
      await t.wait(600);
      t.check("a short drag springs back", !!find("Storage almost full") && t.near(t.rect(find("Storage almost full")).left, r.left, 1));
      r = t.rect(find("Storage almost full"));
      await t.drag(r.left + 60, r.top + r.height / 2, 140, 0);
      const xs = [];
      for (let i = 0; i < 20; i++) {
        await t.frame();
        const el = t.qa("[data-toast]").find((e) => e.textContent.includes("Storage almost full"));
        if (el) xs.push(Math.round(t.rect(el).left));
      }
      await t.until(() => !t.qa("[data-toast]").some((e) => e.textContent.includes("Storage almost full")), 1500);
      t.check("a long one carries it off to the right", xs.length > 0 && xs.at(-1) > r.left + 100 && !t.qa("[data-toast]").some((e) => e.textContent.includes("Storage almost full")), xs.slice(-3));
      await t.click(t.byText("button", "Five"));
      await t.wait(500);
      await t.click(t.byText("button", "Dismiss all"));
      await t.until(() => t.qa("[data-toast]").length === 0, 1500);
      t.check("dismiss() closes them all", t.qa("[data-toast]").length === 0);
    },
  },
  {
    name: "beside a right-hand sheet it moves to the bottom left, and still works",
    path,
    run: async (t) => {
      await t.click(t.byText("button", "Right sheet"));
      await t.wait(1100);
      await t.click(t.byText("button", "Toast from the sheet"));
      const el = await t.until(() => t.qa("[data-toast]").find((e) => e.textContent.includes("From the sheet")), 1500);
      await t.wait(500);
      const r = t.rect(el);
      t.check("bottom left at the gutter, clear of the sheet", t.near(r.left, 32, 1) && r.right < innerWidth - 480, [r.left, r.right]);
      t.check("not hidden from screen readers", !el.closest("[aria-hidden=true]"));
      await t.click(t.q('[aria-label="Close"]', el));
      await t.wait(500);
      t.check("its close button works, and the sheet stays open", !t.qa("[data-toast]").some((e) => e.textContent.includes("From the sheet") && !e.hasAttribute("data-ending-style")) && !!t.q("[role=dialog]"));
    },
  },
  {
    name: "phones: full width at the gutter; above a bottom sheet, at the top",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      await t.click(t.byText("button", "Plain"));
      await t.wait(600);
      let el = t.qa("[data-toast]").find((e) => e.textContent.includes("Link copied"));
      let r = t.rect(el);
      t.check("full width at the gutter", t.near(r.left, 16, 1) && t.near(innerWidth - r.right, 16, 1), [r.left, innerWidth - r.right]);
      await t.click(t.byText("button", "Right sheet"));
      await t.wait(1100);
      await t.click(t.byText("button", "Toast from the sheet"));
      el = await t.until(() => t.qa("[data-toast]").find((e) => e.textContent.includes("From the sheet")), 1500);
      await t.wait(600);
      r = t.rect(el);
      t.check("above a bottom sheet the stack sits at the top", r.top < 60, r.top);
    },
  },
  {
    name: "reduced motion: toasts fade in place",
    path,
    reduce: true,
    run: async (t) => {
      t.click(t.byText("button", "Plain"));
      const frames = [];
      const end = performance.now() + 400;
      while (performance.now() < end) {
        await t.frame();
        const el = t.qa("[data-toast]").find((e) => e.textContent.includes("Link copied"));
        if (el) frames.push(t.look(el));
      }
      t.check("no movement", frames.length > 0 && frames.every((f) => f.y === 0 && f.x === 0), frames.slice(0, 3));
      t.check("a fade", frames.some((f) => f.opacity > 0 && f.opacity < 1), frames.slice(0, 3));
    },
  },
];

export default cases;
