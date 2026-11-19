// The Kbd's page (/components/kbd): a still component, whose stage changes the one thing Kbd
// decides by itself, how the keys are written for the reader's computer. Each run is a function
// that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/kbd";

const cases = [
  {
    name: "a still component's stage: the Kbd alone, one control, no tool rail, and only the sections the page has",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      t.check("no tool rail: nothing moves, and nothing is pressed", !t.q('[aria-label="Preview tools"]', stage));
      const listed = t
        .qa("nav a")
        .filter((a) => a.getAttribute("href")?.startsWith("#") && t.rect(a).width > 0)
        .map((a) => a.textContent);
      t.check(
        "the sidebar lists Preview, Installation, API and Related, with no Keyboard section",
        listed.join(",") === "Preview,Installation,API,Related",
        listed,
      );
      t.check("the page has no Keyboard section", !t.q("#keyboard"));
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the kbd"]').find((d) => t.rect(d).width > 0);
      const choices = t.qa("[role=radio]", dock).map((r) => r.textContent.trim());
      t.check("the dock is one control: Mac or Windows", choices.join(",") === "Mac,Windows", choices);
      t.check(
        "the stage holds the Kbd and nothing else: no sentence, button, tooltip or menu around it",
        !t.q("button, p, [role=tooltip]", t.q(".h-96 .isolate > div", stage)) && t.qa(".h-96 .isolate kbd", stage).length > 0,
      );
      const mac = /mac|iphone|ipad/i.test(navigator.userAgentData?.platform ?? navigator.userAgent);
      const on = t.q("[role=radio][aria-checked=true]", dock)?.textContent.trim();
      const corner = t.q("[aria-live=polite]", stage).innerText;
      t.check("it starts on the reader's own computer, and the corner says which", on === (mac ? "Mac" : "Windows") && corner.startsWith(on), [
        on,
        corner.slice(0, 30),
      ]);
    },
  },
  {
    name: "the computer changes every key, never the code",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      const dock = t.qa('#preview [role=toolbar][aria-label="Configure the kbd"]').find((d) => t.rect(d).width > 0);
      const keys = () => t.q(".h-96", stage).innerText.replace(/\s+/g, " ");
      const code = () =>
        t
          .qa("pre", stage)
          .map((p) => p.textContent)
          .join(" ");
      const pick = async (name) => {
        await t.click(t.qa("[role=radio]", dock).find((r) => r.textContent.trim() === name));
        await t.move(2, 2);
        await t.wait(300);
        return { keys: keys(), said: t.q(".h-96 kbd", stage).textContent, code: code() };
      };
      const mac = await pick("Mac");
      const win = await pick("Windows");
      t.check("on a Mac: ⌘ and ⇧, read out as Command and Shift", /⌘/.test(mac.keys) && /⇧/.test(mac.keys) && /Command/.test(mac.said), mac);
      t.check("on Windows: Ctrl and Shift written out", /Ctrl/.test(win.keys) && /Shift/.test(win.keys) && !/⌘/.test(win.keys), win.keys);
      t.check(
        "the code is the same on both, with no platform in it",
        mac.code === win.code && /keys=\{\["mod", "shift", "P"\]\}/.test(mac.code) && !/platform/i.test(mac.code),
        mac.code.slice(0, 120),
      );
    },
  },
  {
    name: "phones: the dock is one menu, named on its first line, with no tools menu",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const dock = t.qa("#preview [role=toolbar]").find((d) => t.rect(d).width > 0);
      t.check(
        "the dock fits the screen",
        !!dock && t.rect(dock).left >= 16 && t.rect(dock).right <= innerWidth - 16,
        dock && [t.rect(dock).left, t.rect(dock).right],
      );
      t.check("one menu, and no tools menu", t.qa("button[aria-haspopup]", dock).length === 1 && !t.q('[aria-label="Preview tools"]', dock));
      await t.click(t.q('[aria-label^="Computer:"]', dock));
      const menu = await t.until(() => t.q("[role=menu]"), 1500);
      t.check("the menu's first line names it", menu?.innerText.split("\n")[0] === "Computer", menu?.innerText.slice(0, 30));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
    },
  },
];

export default cases;
