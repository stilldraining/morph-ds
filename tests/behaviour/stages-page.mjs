// The stage's own controls never take on the motion of the component they show (app/stages: every
// stage on one page). The owner caught the stage's switch crawling under Slow motion, and the
// stage's tooltips following its Reduced motion switch (2026-12-05): both tools are the
// component's, so every stage's dock, tools and tooltips must keep their own speed and motion.
// Each run is a function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/stages";

const cases = [
  {
    name: "slow motion: on every stage, the dock and tools settle at their own speed whatever is changed",
    path,
    run: async (t) => {
      const slugs = t.qa("main h2[id^=stage-]").map((h) => h.id.slice("stage-".length));
      const late = [];
      let actions = 0;
      for (const slug of slugs) {
        const stage = t.q(`#stage-${slug}`).parentElement.querySelector("#preview");
        stage.scrollIntoView({ block: "center", behavior: "instant" });
        await t.wait(150);
        const rail = t.q('[role=toolbar][aria-label="Preview tools"]', stage);
        const slow = rail && t.q('button[aria-label="Slow motion"]', rail);
        if (!slow) continue;
        await t.click(slow);
        await t.move(2, 2);
        await t.wait(300);
        // Everything on the stage that isn't the component: its dock, tools, corner and code.
        const chrome = () => t.qa("*", stage).filter((e) => !e.closest("[data-stage-component]") && t.rect(e).width > 0);
        const look = () =>
          chrome()
            .map((e) => {
              const r = t.rect(e);
              const s = getComputedStyle(e);
              return `${Math.round(r.left * 2)},${Math.round(r.top * 2)},${Math.round(r.width * 2)},${Math.round(r.height * 2)},${(+s.opacity).toFixed(2)}`;
            })
            .join(";");
        // How long after a press the stage's own controls keep moving.
        const settle = async (el) => {
          await t.click(el);
          await t.move(2, 2);
          const t0 = performance.now();
          let last = look();
          let movedAt = 0;
          while (performance.now() - t0 < 2500) {
            await t.frame();
            const now = look();
            if (now !== last) movedAt = performance.now() - t0;
            last = now;
            if (performance.now() - t0 - movedAt > 400) break;
          }
          return Math.round(movedAt);
        };
        const dock = t.qa('[role=toolbar][aria-label^="Configure"]', stage).find((d) => t.rect(d).width > 0);
        const press = async (el, what) => {
          const ms = await settle(el);
          actions++;
          if (ms > 800) late.push(`${slug} · ${what}: still moving ${ms}ms after`);
        };
        // Every switch the dock shows now, on and off (a state's switch is live only in that state).
        const switches = async (where) => {
          for (const s of t.qa("[role=switch]", dock).filter((s) => !s.closest("[inert]") && t.rect(s).width > 0)) {
            await press(s, `${where}: ${s.textContent.trim()} on`);
            await press(s, `${where}: ${s.textContent.trim()} off`);
          }
        };
        if (dock) {
          await switches("at the start");
          // Each choice's every option, and the switches each option brings.
          for (const g of t.qa("[role=radiogroup]", dock)) {
            for (const radio of t.qa("[role=radio]", g)) {
              if (radio.getAttribute("aria-checked") === "true" || radio.getAttribute("aria-disabled") === "true") continue;
              const what = `${g.getAttribute("aria-label")}: ${radio.getAttribute("aria-label") || radio.textContent.trim()}`;
              await press(radio, what);
              await switches(what);
            }
          }
          for (const next of t.qa('button[aria-label^="Next"]', dock)) await press(next, next.getAttribute("aria-label"));
        }
        await t.click(t.q('button[aria-label="Reset"]', rail));
        await t.move(2, 2);
        await t.wait(200);
      }
      t.check(`every dock press, on every stage, settles within 800ms with slow motion on (${actions} presses)`, late.length === 0 && actions > 20, late.slice(0, 12));
    },
  },
  {
    name: "reduced motion: on every stage, the stage's own tooltips and menus keep their full motion",
    path,
    run: async (t) => {
      const slugs = t.qa("main h2[id^=stage-]").map((h) => h.id.slice("stage-".length));
      const marked = [];
      let looked = 0;
      for (const slug of slugs) {
        const stage = t.q(`#stage-${slug}`).parentElement.querySelector("#preview");
        stage.scrollIntoView({ block: "center", behavior: "instant" });
        await t.wait(150);
        const rail = t.q('[role=toolbar][aria-label="Preview tools"]', stage);
        const reduced = rail && t.q('button[aria-label="Reduced motion"]', rail);
        if (!reduced) continue;
        await t.click(reduced);
        // Point at a tool other than the one just pressed, so its tooltip opens fresh.
        const tool = t.qa("button[aria-label]", rail).find((b) => b !== reduced && b.getAttribute("aria-label") !== "Reset");
        await t.move(2, 2);
        await t.wait(500);
        const r = t.rect(tool);
        await t.move(r.left + r.width / 2, r.top + r.height / 2);
        const label = tool.getAttribute("aria-label");
        const tip = await t.until(() => t.qa("[role=tooltip]").find((e) => e.textContent.trim() === label && t.rect(e).width > 0), 1500);
        looked++;
        if (!tip) marked.push(`${slug}: no tooltip on ${label}`);
        // It grows in from 96%: reduced motion would start it at full size (the role's --reveal-scale).
        else if (!(parseFloat(getComputedStyle(tip).getPropertyValue("--reveal-scale")) < 1)) marked.push(`${slug}: the ${label} tooltip starts at full size, as if reduced`);
        await t.move(2, 2);
        await t.click(t.q('button[aria-label="Reset"]', rail));
        await t.move(2, 2);
        await t.wait(200);
      }
      t.check(`with a stage's Reduced motion on, its own tooltips aren't reduced (${looked} stages)`, marked.length === 0 && looked > 10, marked);
    },
  },
];

export default cases;
