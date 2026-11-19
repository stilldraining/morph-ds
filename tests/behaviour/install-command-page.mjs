// The Install command's page (/components/install-command): no prop changes its look, so there's
// no dock; all of it is live. The switch changes the command, and every install command on the
// page follows; copy copies it. The rail's Narrow tool shows what its code reads of its width:
// "Terminal" gives way under 384px. Each run is a function that runs in the page with `t`, the
// helpers in scripts/test-behaviour.mjs.
const path = "/components/install-command";

const cases = [
  {
    name: "no dock; the rail has every tool, Narrow too; Terminal, the four managers and copy",
    path,
    run: async (t) => {
      const terminal = (t, root) => t.qa("span", root).find((s) => s.textContent.trim() === "Terminal" && s.querySelector("svg"));
      const stage = t.q("#preview");
      const canvas = t.q("[data-canvas]", stage);
      t.check("no dock", !t.qa('[role=toolbar][aria-label="Configure the install command"]', stage).some((d) => t.rect(d).width > 0));
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: slow and reduced motion, tap area, narrow and reset", rail.join(",") === "Slow motion,Reduced motion,Tap area,Narrow,Reset", rail);
      const managers = t.qa("[role=radio]", canvas).map((r) => r.textContent.trim());
      t.check("pnpm, npm, yarn and bun", managers.join(",") === "pnpm,npm,yarn,bun", managers);
      const label = terminal(t, canvas);
      t.check("Terminal shows", !!label && getComputedStyle(label).display !== "none");
      t.check("and the code says commands", /commands=\{\{/.test(t.qa("pre", stage).at(-1).textContent));
    },
  },
  {
    name: "live: choosing npm changes the command, and the page's install commands follow; copy copies it",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const canvas = t.q("[data-canvas]", stage);
      canvas.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(t.qa("[role=radio]", canvas).find((r) => r.textContent.trim() === "npm"));
      await t.wait(500);
      t.check("the stage's command is npm's", /npm install @acme\/storage/.test(t.q("pre", canvas).textContent), t.q("pre", canvas).textContent);
      const install = t.qa("#installation pre").find((p) => /morph-ds add/.test(p.textContent));
      t.check("the Installation section follows: npm", !!install && /^npx /.test(install.textContent.trim()), install?.textContent);
      const header = t.qa("article code").find((c) => /morph-ds add install-command/.test(c.textContent) && !c.closest("#installation, #preview"));
      t.check("and the Install line at the top", /^\$ npx /.test(header?.textContent.trim() ?? ""), header?.textContent);
      await t.click(t.qa("button", canvas).find((b) => b.getAttribute("aria-label") === "Copy the command"));
      await t.wait(300);
      const copied = await navigator.clipboard.readText().catch(() => "");
      t.check("copy copies the command", copied === "npm install @acme/storage", copied);
      // Put the reader's choice back for the cases after this one.
      await t.click(t.qa("[role=radio]", canvas).find((r) => r.textContent.trim() === "pnpm"));
      await t.wait(300);
    },
  },
  {
    name: "Narrow: in 320px Terminal gives way and the switch and copy fit; Reset brings it back",
    path,
    run: async (t) => {
      const terminal = (t, root) => t.qa("span", root).find((s) => s.textContent.trim() === "Terminal" && s.querySelector("svg"));
      const stage = t.q("#preview");
      const canvas = t.q("[data-canvas]", stage);
      stage.scrollIntoView({ block: "start", behavior: "instant" });
      await t.wait(200);
      await t.click(t.qa('[aria-label="Narrow"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
      await t.wait(400);
      const card = t.q(".code-body", canvas).closest(".rounded-card");
      t.check("320px wide or less", t.rect(card).width <= 320, t.rect(card).width);
      t.check("Terminal gives way", getComputedStyle(terminal(t, canvas)).display === "none");
      const copy = t.qa("button", canvas).find((b) => b.getAttribute("aria-label") === "Copy the command");
      const bun = t.qa("[role=radio]", canvas).find((r) => r.textContent.trim() === "bun");
      const pnpm = t.qa("[role=radio]", canvas).find((r) => r.textContent.trim() === "pnpm");
      t.check(
        "the switch and copy fit inside, at the right as when wide: copy 4px in, the switch at least 4px in",
        t.rect(pnpm).left - t.rect(card).left >= 5 && t.near(t.rect(card).right - t.rect(copy).right, 5, 1) && t.rect(bun).right <= t.rect(copy).left,
        [t.rect(card).left, t.rect(pnpm).left, t.rect(bun).right, t.rect(copy).left, t.rect(copy).right, t.rect(card).right],
      );
      t.check("the corner: Narrow", /^Narrow/.test(t.q("[data-canvas] > [aria-live]", stage)?.textContent ?? ""));
      await t.click(t.qa('[aria-label="Reset"]', stage).find((b) => t.rect(b).width > 0));
      await t.move(2, 2);
      await t.wait(400);
      t.check("Reset: Terminal shows again", getComputedStyle(terminal(t, canvas)).display !== "none");
    },
  },
  {
    name: "phones: the tools fit; nothing scrolls sideways",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const stage = t.q("#preview");
      const tools = t.qa("button[aria-haspopup]", stage).filter((b) => t.rect(b).width > 0);
      t.check(
        "the tools menu fits the screen",
        tools.length >= 1 && tools.every((b) => t.rect(b).left >= 16 && t.rect(b).right <= innerWidth - 16),
        tools.length,
      );
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
