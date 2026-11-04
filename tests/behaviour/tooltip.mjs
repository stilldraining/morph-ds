// The tooltip (components/ui/tooltip.tsx) on its bench, app/test/tooltip. Each run is a
// function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs; it
// can't use anything from this file, so each one finds its tooltips itself.
const path = "/test/tooltip";

const cases = [
  {
    name: "hover: waits, grows from its trigger above it, and goes when the pointer leaves",
    path,
    run: async (t) => {
      const shown = () => t.qa("[role=tooltip]").find((e) => e.textContent.startsWith("Copy") && t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0);
      const b = t.rect(t.q('[aria-label="Copy"]'));
      await t.move(b.left + b.width / 2, b.top + b.height / 2);
      await t.wait(200);
      t.check("not yet, at 200ms", !shown());
      const frames = [];
      const end = performance.now() + 700;
      while (performance.now() < end) {
        await t.frame();
        const s = shown();
        if (s) frames.push(t.look(s));
      }
      t.check("then shows", !!shown());
      t.check("its entrance fades and grows", frames.some((f) => f.opacity > 0 && f.opacity < 1 && f.scale < 1), frames.slice(0, 4));
      await t.wait(250);
      const tip = shown();
      t.check("6px above, centred on the trigger", !!tip && t.near(b.top - t.rect(tip).bottom, 6) && t.near(t.rect(tip).left + t.rect(tip).width / 2, b.left + b.width / 2), tip && b.top - t.rect(tip).bottom);
      t.check("on the tooltip layer", !!tip && getComputedStyle(tip.parentElement).zIndex === "60");
      await t.move(b.left + b.width / 2, b.top - 12);
      await t.wait(300);
      t.check("the pointer can move onto it", !!shown());
      const away = t.rect(t.q("#away"));
      await t.move(away.left + 10, away.top + 10);
      await t.until(() => !shown(), 1000);
      t.check("leaving, it goes", !shown());
    },
  },
  {
    name: "along a toolbar: the next shows at once, with no entrance",
    path,
    run: async (t) => {
      const visible = (label) => t.qa("[role=tooltip]").find((e) => e.textContent.startsWith(label) && t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0);
      const at = (label) => {
        const r = t.rect(t.q(`[aria-label="${label}"]`));
        return [r.left + r.width / 2, r.top + r.height / 2];
      };
      await t.move(...at("Copy"));
      await t.until(() => visible("Copy"), 1500);
      await t.wait(200);
      await t.move(...at("Share"));
      const start = performance.now();
      const first = await t.until(() => visible("Share") && t.look(visible("Share")), 600);
      const took = performance.now() - start;
      t.check("the next shows at once", !!first && took < 150, Math.round(took));
      t.check("with no entrance", !!first && first.opacity === 1 && first.scale === 1, first);
      t.check("the one before goes", !visible("Copy"));
    },
  },
  {
    name: "Esc and a press close it; keyboard focus opens it, a click doesn't",
    path,
    run: async (t) => {
      const visible = () => t.qa("[role=tooltip]").find((e) => e.textContent.startsWith("Copy") && t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0);
      const copy = t.q('[aria-label="Copy"]');
      const b = t.rect(copy);
      await t.move(b.left + b.width / 2, b.top + b.height / 2);
      await t.until(() => visible(), 1500);
      await t.press("Escape");
      await t.until(() => !visible(), 800);
      t.check("Esc closes it", !visible());
      await t.wait(900);
      t.check("and it stays closed while the pointer stays", !visible());
      await t.click(t.q("#away"));
      await t.wait(400);
      await t.move(b.left + b.width / 2, b.top + b.height / 2);
      await t.until(() => visible(), 1500);
      await t.click(copy);
      await t.until(() => !visible(), 800);
      t.check("pressing the trigger closes it", !visible());
      await t.wait(700);
      t.check("and it stays closed while the pointer stays", !visible());
      await t.click(t.q("#away"));
      await t.wait(600);
      t.check("a click that focuses a trigger doesn't open it", !visible());
      t.q('[aria-label="Top edge"]').focus();
      await t.press("Tab");
      t.check("Tab lands on the toolbar's first button", document.activeElement === copy, t.active());
      await t.until(() => visible(), 1500);
      t.check("keyboard focus opens it after the wait", !!visible());
    },
  },
  {
    name: "screen readers: described by it, unless it only repeats the label",
    path,
    run: async (t) => {
      const text = (el) =>
        (el.getAttribute("aria-describedby") ?? "")
          .split(" ")
          .map((id) => document.getElementById(id)?.textContent ?? "")
          .join(" ")
          .trim();
      t.check("before any hover, Copy is described by its tooltip", text(t.q('[aria-label="Copy"]')).startsWith("Copy"), text(t.q('[aria-label="Copy"]')));
      t.check("the long one too", text(t.q('[aria-label="Delete"]')).startsWith("Moves it to the bin"), text(t.q('[aria-label="Delete"]')));
      t.check("Share isn't: its tooltip only repeats its name", !t.q('[aria-label="Share"]').getAttribute("aria-describedby"));
    },
  },
  {
    name: "switched off, at the edge, by touch, and inside a sheet",
    path,
    run: async (t) => {
      const visible = (label) => t.qa("[role=tooltip]").find((e) => e.textContent.startsWith(label) && t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0);
      const ob = t.rect(t.byText("button", "Off"));
      await t.move(ob.left + 5, ob.top + 5);
      await t.wait(900);
      t.check("a switched-off tooltip never shows", !visible("Never shown"));
      const top = t.rect(t.q('[aria-label="Top edge"]'));
      await t.move(top.left + 5, top.top + 5);
      const tip = await t.until(() => visible("Notifications"), 1500);
      await t.wait(250);
      t.check("with no room above, it flips below", !!tip && tip.getAttribute("data-side") === "bottom" && t.near(t.rect(tip).top - top.bottom, 6), tip && [tip.getAttribute("data-side"), t.rect(tip).top - top.bottom]);
      await t.move(5, 700);
      await t.until(() => !visible("Notifications"), 1000);
      await t.wait(400);
      await t.tap(t.q('[aria-label="Share"]'));
      await t.wait(900);
      t.check("touch never shows one", !visible("Share"));
      await t.click(t.byText("button", "Open sheet"));
      await t.wait(1100);
      const sb = t.rect(t.q('[aria-label="Copy in sheet"]'));
      await t.move(sb.left + sb.width / 2, sb.top + sb.height / 2);
      const st = await t.until(() => t.qa("[role=tooltip]").find((e) => e.textContent.startsWith("Copy") && t.rect(e).width > 0 && t.near(t.rect(e).bottom, sb.top - 6, 2)), 1500);
      await t.wait(250);
      const r = st && t.rect(st);
      t.check("inside a sheet it shows above the sheet", !!st && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest("[role=tooltip]") === st);
    },
  },
  {
    name: "reduced motion: a fade, with no movement",
    path,
    reduce: true,
    run: async (t) => {
      const shown = () => t.qa("[role=tooltip]").find((e) => e.textContent.startsWith("Copy") && t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0);
      const b = t.rect(t.q('[aria-label="Copy"]'));
      await t.move(b.left + b.width / 2, b.top + b.height / 2);
      await t.until(() => shown(), 1500);
      const frames = [];
      for (let i = 0; i < 20; i++) {
        await t.frame();
        if (shown()) frames.push(t.look(shown()));
      }
      t.check("it doesn't grow or move", frames.length > 0 && frames.every((f) => f.scale === 1 && f.x === 0 && f.y === 0), frames.slice(0, 3));
    },
  },
];

export default cases;
