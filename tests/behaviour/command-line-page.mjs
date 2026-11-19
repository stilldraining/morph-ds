// The Command line's page (/components/command-line): the dock is its label; the rest is live:
// the hint is a real tooltip, copy copies the command alone, and the page's own Install line
// follows the package manager chosen in its Installation section. Each run is a function that
// runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/command-line";

const cases = [
  {
    name: "the dock is Label: None and Install; the rail has every tool but Narrow",
    path,
    run: async (t) => {
      const dockOf = (t) => t.qa('#preview [role=toolbar][aria-label="Configure the command line"]').find((d) => t.rect(d).width > 0);
      const stage = t.q("#preview");
      const choices = t.qa("[role=radio]", dockOf(t)).map((r) => r.textContent.trim());
      t.check("None and Install", choices.join(",") === "None,Install", choices);
      const rail = t.qa('[role=toolbar][aria-label="Preview tools"] button', stage).map((b) => b.getAttribute("aria-label"));
      t.check("the rail: slow and reduced motion, tap area and reset", rail.join(",") === "Slow motion,Reduced motion,Tap area,Reset", rail);
    },
  },
  {
    name: "one 32px box with $, the command and copy; Install puts the word before it, and the code says so",
    path,
    run: async (t) => {
      const dockOf = (t) => t.qa('#preview [role=toolbar][aria-label="Configure the command line"]').find((d) => t.rect(d).width > 0);
      const stage = t.q("#preview");
      const canvas = t.q("[data-canvas]", stage);
      const dock = dockOf(t);
      dock.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const written = () => t.qa("pre", stage).at(-1).textContent;
      const box = () => t.qa("span", canvas).find((s) => t.rect(s).height > 0 && /acme\/storage/.test(s.textContent) && s.querySelector("button"));
      t.check(
        "None: 32px, $ and the command",
        !!box() && t.near(t.rect(box()).height, 32, 1) && box().textContent.trim() === "$ npm install @acme/storage",
        box()?.textContent,
      );
      t.check("and the code has no label", /command="npm install @acme\/storage"/.test(written()) && !/label=/.test(written()));
      await t.click(t.qa("[role=radio]", dock).find((r) => r.textContent.trim() === "Install"));
      await t.move(2, 2);
      await t.wait(300);
      t.check("Install: the word before it", /^Install\s*\$ npm install/.test(box()?.textContent.trim() ?? ""), box()?.textContent);
      t.check("and the code says label", /label="Install"/.test(written()));
    },
  },
  {
    name: "live: pointing at the command shows its hint; copy copies the command without the $",
    path,
    run: async (t) => {
      const canvas = t.q("#preview [data-canvas]");
      canvas.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const command = t.q("code", canvas);
      const at = t.rect(command);
      await t.move(at.left + at.width / 2, at.top + at.height / 2);
      const tip = await t.until(() => t.qa("[role=tooltip]").find((e) => /storage client/.test(e.textContent)), 2000);
      t.check("the hint, as a tooltip", !!tip, tip?.textContent);
      await t.move(2, 2);
      await t.click(t.qa("button", canvas).find((b) => b.getAttribute("aria-label") === "Copy the command"));
      await t.wait(300);
      const copied = await navigator.clipboard.readText().catch(() => "");
      t.check("the command alone", copied === "npm install @acme/storage", copied);
    },
  },
  {
    name: "the page's Install line follows the package manager chosen in Installation",
    path,
    run: async (t) => {
      const header = () => t.qa("article code").find((c) => /morph-ds add command-line/.test(c.textContent) && !c.closest("#installation, #preview"));
      t.check("pnpm to start", /^\$ pnpm dlx morph-ds add command-line$/.test(header()?.textContent.trim() ?? ""), header()?.textContent);
      const install = t.q("#installation");
      install.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      await t.click(t.qa("[role=radio]", install).find((r) => r.textContent.trim() === "npm"));
      await t.wait(300);
      t.check("npm, once chosen below", /^\$ npx morph-ds add command-line$/.test(header()?.textContent.trim() ?? ""), header()?.textContent);
      // Put the reader's choice back for the cases after this one.
      await t.click(t.qa("[role=radio]", install).find((r) => r.textContent.trim() === "pnpm"));
      await t.wait(300);
    },
  },
  {
    name: "phones: one menu and the tools fit; nothing scrolls sideways",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const dockOf = (t) => t.qa('#preview [role=toolbar][aria-label="Configure the command line"]').find((d) => t.rect(d).width > 0);
      const dock = dockOf(t);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("the label menu and the tools", t.qa("button[aria-haspopup]", dock).length === 2);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
