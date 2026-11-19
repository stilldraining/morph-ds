// The Code block's page (/components/code-block): the dock is Line numbers; the rest is live:
// copy copies, and the file is long enough to fold, so Show all opens it. Each run is a function
// that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/code-block";

const cases = [
  {
    name: "the dock is Line numbers: Off and On; the rail has every tool but Narrow",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the code block"]').find((d) => t.rect(d).width > 0);
      const choices = t.qa("[role=radio]", dock).map((r) => r.textContent.trim());
      t.check("Off and On", choices.join(",") === "Off,On", choices);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: slow and reduced motion, tap area and reset", rail.join(",") === "Slow motion,Reduced motion,Tap area,Reset", rail);
    },
  },
  {
    name: "a file folded to its peek, with its name; On numbers the lines and the code says lineNumbers",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const canvas = t.q("[data-canvas]", stage);
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the code block"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const written = () => t.qa("pre", stage).at(-1).textContent;
      t.check(
        "the header names lib/format.ts, the code is real text, and it says so",
        /lib\/format\.ts/.test(canvas.textContent) && /formatBytes/.test(t.q("pre", canvas)?.textContent ?? "") && /title="lib\/format\.ts"/.test(written()),
      );
      const showAll = t.qa("button", canvas).find((b) => /^Show all 18 lines$/.test(b.textContent.trim()));
      t.check("folded, with Show all 18 lines", !!showAll && showAll.getAttribute("aria-expanded") === "false");
      t.check("no line numbers, and the code doesn't say lineNumbers", !t.q(".code-numbers", canvas) && !/lineNumbers/.test(written()));
      await t.click(t.qa("[role=radio]", dock).find((r) => r.textContent.trim() === "On"));
      await t.move(2, 2);
      await t.wait(300);
      t.check("On: numbered, and the code says lineNumbers", !!t.q(".code-numbers", canvas) && /lineNumbers/.test(written()));
    },
  },
  {
    name: "Show all opens the file in full, under the corner and above the dock; focus moves to copy",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const canvas = t.q("[data-canvas]", stage);
      t.check("608px tall", t.near(t.rect(canvas).height, 608, 1), t.rect(canvas).height);
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the code block"]').find((d) => t.rect(d).width > 0);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const block = t.q(".code-body", canvas).closest(".rounded-card");
      const folded = t.rect(block).height;
      await t.click(t.qa("button", canvas).find((b) => /^Show all/.test(b.textContent.trim())));
      await t.wait(900);
      const open = t.rect(block);
      t.check("it opened", open.height > folded + 100 && !t.qa("button", canvas).some((b) => /^Show all/.test(b.textContent.trim())), [folded, open.height]);
      const corner = t.rect(t.q("[data-canvas] > [aria-live]", stage));
      t.check("under the corner and above the dock", open.top >= corner.bottom && open.bottom <= t.rect(dock).top, [
        corner.bottom,
        open.top,
        open.bottom,
        t.rect(dock).top,
      ]);
      t.check("focus is on copy", t.active() === "Copy code", t.active());
    },
  },
  {
    name: "copy copies the code",
    path,
    run: async (t) => {
      const canvas = t.q("#preview [data-canvas]");
      canvas.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(t.qa("button", canvas).find((b) => b.getAttribute("aria-label") === "Copy code"));
      await t.wait(300);
      const copied = await navigator.clipboard.readText().catch(() => "");
      t.check(
        "the whole file, as text",
        copied.startsWith('const units = ["B"') && copied.trim().endsWith("}") && copied.split("\n").length === 18,
        copied.split("\n").length,
      );
    },
  },
  {
    name: "phones: one menu and the tools fit; the block scrolls inside itself, the page doesn't",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the code block"]').find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("the line numbers menu and the tools", t.qa("button[aria-haspopup]", dock).length === 2);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
