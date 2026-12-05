// The component page (/components/button): every place it uses an interactive component, so
// a change to one is checked where people meet it, not only on its bench. Each run is a
// function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/button";

const cases = [
  {
    name: "the install line's tooltip, and copying the prompt",
    path,
    run: async (t) => {
      const shown = (text) =>
        t.qa("[role=tooltip]").find((e) => e.textContent.startsWith(text) && t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0);
      const pill = t.qa("span[tabindex='0']").find((e) => e.textContent.includes("Install"));
      const pr = t.rect(pill);
      await t.move(pr.left + 10, pr.top + pr.height / 2);
      const tip = await t.until(() => shown("Run this in your project"), 1500);
      await t.wait(250);
      t.check("hovering the install line shows its tooltip", !!tip);
      t.check(
        "below it, lined up with its start edge",
        !!tip && t.near(t.rect(tip).top - pr.bottom, 6) && t.near(t.rect(tip).left, pr.left),
        tip && [t.rect(tip).top - pr.bottom, t.rect(tip).left - pr.left],
      );
      await t.move(5, 5);
      await t.click(t.byText("button", "Copy prompt"));
      const text = await navigator.clipboard.readText().catch(() => "");
      t.check(
        "Copy prompt copies the install command and the guide",
        text.includes("install it with `npx morph-ds add button`") && text.includes("## Not what you may remember"),
        text.slice(0, 80),
      );
      const toastEl = await t.until(() => t.qa("[data-toast]").find((e) => e.textContent.includes("Prompt copied")), 1500);
      t.check("and says so in a toast", !!toastEl);
    },
  },
  {
    name: "the AI menu: View as Markdown is a link to the guide, and Connect over MCP copies the server's setup",
    path,
    run: async (t) => {
      const chevron = t.q('[aria-label="More ways to hand this to an AI"]');
      await t.click(chevron);
      await t.wait(300);
      // Not clicked: it would open a tab the test can't close. What it opens is fetched instead.
      const link = t.byText("[role=menuitem]", "View as Markdown");
      t.check(
        "a menu item that's a real link to the guide, opening a new tab",
        link?.tagName === "A" && link.getAttribute("href") === "/guides/button.md" && link.target === "_blank",
        link?.outerHTML.slice(0, 120),
      );
      const response = await fetch("/guides/button.md");
      const text = await response.text();
      t.check(
        "the address serves the guide as Markdown, for the browser to show",
        response.ok && /^text\/(markdown|plain)/.test(response.headers.get("content-type") ?? "") && text.includes("## Not what you may remember"),
        response.headers.get("content-type"),
      );
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("Esc closes the menu, focus back on its button", !t.q("[role=menu]") && document.activeElement === chevron, t.active());
      // Connect over MCP copies the server's setup, ready for .mcp.json, and says where it goes.
      await t.click(chevron);
      await t.wait(300);
      await t.click(t.byText("[role=menuitem]", "Connect over MCP"));
      const setup = await navigator.clipboard.readText().catch(() => "");
      let parsed = null;
      try {
        parsed = JSON.parse(setup);
      } catch {}
      t.check(
        "Connect over MCP copies the server's setup, as .mcp.json takes it",
        parsed?.mcpServers?.["morph-ds"]?.args?.join(" ") === "morph-ds mcp",
        setup.slice(0, 80),
      );
      t.check(
        "and a toast says where to paste it",
        !!(await t.until(() => t.qa("[data-toast]").find((e) => e.textContent.includes("MCP setup copied") && e.textContent.includes(".mcp.json")), 1500)),
      );
    },
  },
  {
    name: "the stage: its segmented controls and state menu change the preview",
    path,
    run: async (t) => {
      const group = (name) => t.qa(`[role=radiogroup][aria-label="${name}"]`).find((g) => t.rect(g).width > 0);
      const stageCode = () =>
        t
          .qa("pre")
          .map((p) => p.textContent)
          .join(" ");
      const danger = t.q('[role=radio][aria-label="Danger"]', group("Variant"));
      await t.click(danger);
      await t.wait(300);
      t.check("choosing Danger checks it", danger.getAttribute("aria-checked") === "true");
      t.check("and the preview's code follows", stageCode().includes('variant="danger"'), stageCode().slice(0, 120));
      // The dock has no words of its own: pointing at a control names it.
      const size = t.rect(group("Size"));
      await t.move(size.left + size.width / 2, size.top + size.height / 2);
      const named = await t.until(() => t.qa("[role=tooltip]").find((e) => t.rect(e).width > 0 && !e.hasAttribute("data-ending-style") && +getComputedStyle(e.parentElement).opacity > 0), 1500);
      t.check("pointing at a dock control names it in a tooltip", named?.textContent === "Size", named?.textContent);
      // It holds every state's label (so its width never changes) and shows the current one: innerText is what can be seen.
      const stateTrigger = t.qa("button[aria-haspopup=menu]").find((b) => t.rect(b).width > 0 && b.textContent.includes("Pressed"));
      const shownState = () => stateTrigger.innerText.trim();
      const width = t.rect(stateTrigger).width;
      await t.click(stateTrigger);
      await t.wait(400);
      await t.click(t.byText("[role=menuitemradio]", "Hover"));
      await t.wait(300);
      // Its options are radios: a click chooses and leaves the menu open, as the menu's design has it.
      t.check("the state menu chooses Hover, and stays open", shownState() === "Hover" && !!t.q("[role=menu]"), shownState());
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("Esc closes it", !t.q("[role=menu]"));
      await t.click(t.q('[aria-label="Next state"]'));
      await t.wait(200);
      t.check("the next-state button moves on", shownState() === "Pressed", shownState());
      // Its reserve holds every state's name: as wide as the widest, whatever it shows.
      t.check("the state button never changes width", t.rect(stateTrigger).width === width && width < 96, [width, t.rect(stateTrigger).width]);
    },
  },
  {
    name: "slow motion slows the component only: the dock's pill still lands at once and its colours keep their speed",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      stage.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const dock = t.qa('[role=toolbar][aria-label="Configure the button"]', stage).find((d) => t.rect(d).width > 0);
      const group = (name) => t.q(`[role=radiogroup][aria-label="${name}"]`, dock);
      // The pill: one shape, drawn inside the chosen option and moved there by a shared layout animation.
      const pill = () => t.qa("*", group("Size")).find((e) => getComputedStyle(e).position === "absolute" && e.className.includes?.("bg-lift-pressed"));
      const radio = (g, name) =>
        t.qa("[role=radio]", group(g)).find((r) => r.getAttribute("aria-label") === name || r.textContent.trim() === name || r.textContent.includes(name));
      const button = () => t.q("[data-stage-component] button", stage);
      await t.click(t.q('[role=toolbar][aria-label="Preview tools"] button[aria-label="Slow motion"]', stage));
      await t.wait(200);
      const fillBefore = getComputedStyle(button()).backgroundColor;
      await t.click(radio("Size", "Large"));
      await t.wait(120);
      t.check("the dock's pill is already on Large", !!pill() && Math.abs(t.rect(pill()).left - t.rect(radio("Size", "Large")).left) <= 2, pill() && [t.rect(pill()).left, t.rect(radio("Size", "Large")).left]);
      await t.click(radio("Variant", "Danger"));
      await t.wait(300);
      const mid = { fill: getComputedStyle(button()).backgroundColor };
      await t.wait(1200);
      const fillAfter = getComputedStyle(button()).backgroundColor;
      t.check("the button's colour was still changing, at a quarter speed", fillBefore !== fillAfter && mid.fill !== fillAfter, [fillBefore, mid.fill, fillAfter]);
      await t.click(t.q('[role=toolbar][aria-label="Preview tools"] button[aria-label="Reset"]', stage));
    },
  },
  {
    // The owner caught the stage's own tools following its Reduced motion switch (2026-12-05): the
    // switch is the component's, so the stage's tooltips keep their full entrance.
    name: "reduced motion reaches the component only: the stage's own tooltips still grow in",
    path,
    run: async (t) => {
      const stage = t.q("#preview");
      stage.scrollIntoView({ block: "center", behavior: "instant" });
      await t.wait(200);
      const rail = t.q('[role=toolbar][aria-label="Preview tools"]', stage);
      await t.click(t.q('button[aria-label="Reduced motion"]', rail));
      await t.move(2, 2);
      await t.wait(600);
      const tool = t.rect(t.q('button[aria-label="Tap area"]', rail));
      await t.move(tool.left + tool.width / 2, tool.top + tool.height / 2);
      const tip = await t.until(() => t.qa("[role=tooltip]").find((e) => e.textContent.trim() === "Tap area" && t.rect(e).width > 0), 1500);
      t.check("the switch is on: the component's motion is reduced", document.documentElement.dataset.motion === "reduce");
      t.check("the tool's tooltip still grows in from 96%, as with the switch off", !!tip && parseFloat(getComputedStyle(tip).getPropertyValue("--reveal-scale")) < 1);
      await t.click(t.q('button[aria-label="Reset"]', rail));
    },
  },
  {
    name: "installing: manual or command, and the package manager remembered",
    path,
    run: async (t) => {
      const group = (name) => t.qa(`[role=radiogroup][aria-label="${name}"]`).find((g) => t.rect(g).width > 0);
      const pm = group("Package manager");
      pm.scrollIntoView({ block: "center" });
      await t.wait(300);
      await t.click(t.byText("[role=radio]", "npm", pm));
      await t.wait(300);
      const commands = t
        .qa("pre")
        .map((p) => p.textContent)
        .join(" ");
      t.check("choosing npm shows its command", commands.includes("npx morph-ds add button") && !commands.includes("shadcn"), commands.slice(0, 100));
      let saved = null;
      try {
        saved = localStorage.getItem("morph-ds:package-manager");
      } catch {}
      t.check("and remembers it", saved === "npm", saved);
      // The one-line install command at the top follows the same choice, and copies it.
      const line = t.qa("code.truncate").find((c) => c.textContent.includes("morph-ds add button"));
      t.check("the install line at the top follows it", line?.textContent === "$ npx morph-ds add button", line?.textContent);
      line.scrollIntoView({ block: "center" });
      await t.wait(300);
      await t.click(t.q('[aria-label="Copy the command"]', line.closest("span.h-control-sm")));
      const copied = await navigator.clipboard.readText().catch(() => "");
      t.check("its copy button copies the command, without the $", copied === "npx morph-ds add button", copied);
      const toastEl = await t.until(
        () => t.qa("[data-toast]").find((e) => e.textContent.includes("Command copied") && e.textContent.includes("terminal")),
        1500,
      );
      t.check("and a toast says where to paste it", !!toastEl);
      const how = group("How to install");
      how.scrollIntoView({ block: "center" });
      await t.wait(300);
      await t.click(t.byText("[role=radio]", "Manual", how));
      await t.wait(300);
      t.check(
        "Manual lists the files to copy",
        t.qa("code").some((c) => c.textContent === "components/ui/button.tsx"),
      );
    },
  },
  {
    name: "the sidebar: Ctrl B hides it and brings it back (this page's sidebar has no rail)",
    path,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Docs"]');
      document.body.focus();
      await t.press("b", { ctrl: true });
      await t.wait(700);
      t.check("Ctrl B hides it", nav.closest("[data-state]")?.getAttribute("data-state") === "collapsed" && t.rect(nav).width <= 8, t.rect(nav).width);
      await t.press("b", { ctrl: true });
      await t.wait(700);
      t.check("and brings it back", t.rect(nav).width === 240, t.rect(nav).width);
    },
  },
  {
    name: "phones: the navigation opens as a sheet",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const open = t.q('[aria-label="Open navigation"]');
      await t.click(open);
      const sheet = await t.until(() => t.q("[role=dialog]"), 1500);
      await t.wait(1000);
      t.check(
        "a bottom sheet named Docs, full of links",
        !!sheet &&
          document.getElementById(sheet.getAttribute("aria-labelledby") ?? "")?.textContent === "Docs" &&
          t.qa("a", sheet).length > 10 &&
          t.near(t.rect(sheet).top, 56),
      );
      await t.press("Escape");
      await t.until(() => !t.q("[role=dialog]"), 1500);
      t.check("Esc closes it, focus back on its button", !t.q("[role=dialog]") && document.activeElement === open, t.active());
    },
  },
  {
    name: "phones: the tools button takes the on look while a tool is on",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const tools = t.qa('[aria-label="Preview tools"]').find((b) => t.rect(b).width > 0);
      const fill = () => getComputedStyle(tools).backgroundColor;
      const rest = fill();
      tools.scrollIntoView({ block: "center" });
      await t.wait(300);
      await t.click(tools);
      await t.wait(400);
      await t.click(t.byText("[role=menuitemcheckbox]", "Slow motion"));
      await t.until(() => !t.q("[role=menu]"), 1500);
      await t.move(5, 5);
      await t.wait(400);
      const on = fill();
      t.check("a tool on: the button takes the selected tint", on !== rest && tools.className.includes("bg-brand-subtle"), [rest, on]);
      t.check("still a menu button, not a toggle", tools.getAttribute("aria-haspopup") === "menu" && !tools.hasAttribute("aria-pressed"));
      await t.click(tools);
      await t.wait(400);
      await t.click(t.byText("[role=menuitemcheckbox]", "Slow motion"));
      await t.until(() => !t.q("[role=menu]"), 1500);
      await t.move(5, 5);
      await t.wait(400);
      t.check("every tool off: back to rest", fill() === rest, fill());
    },
  },
  {
    name: "phones: the API and Keyboard tables stack their rows, and the steps' numbers stand above their titles",
    path,
    width: 390,
    height: 844,
    run: async (t) => {
      const api = t.q("#api table");
      const row = t.q("tbody tr", api);
      t.check(
        "the API table stacks: rows are blocks, the header kept for screen readers",
        getComputedStyle(api).display === "block" && getComputedStyle(row).display === "flex" && getComputedStyle(t.q("thead", api)).position === "absolute",
      );
      const names = t
        .qa("td span[aria-hidden]", row)
        .filter((s) => t.rect(s).width > 0)
        .map((s) => s.textContent);
      t.check("each fact sits beside its column's name", names.join(",") === "Type,Default", names);
      const bare = t.qa("tbody tr", api).find((r) => t.q('[data-stacked="hide"]', r));
      t.check("a prop with no default leaves the dash out", !!bare && t.rect(t.q('[data-stacked="hide"]', bare)).height === 0);
      t.check("nothing scrolls sideways", document.documentElement.scrollWidth === innerWidth, document.documentElement.scrollWidth);
      const keys = t.q("#keyboard tbody tr");
      t.check(
        "the Keyboard table stacks too: the keys, then what they do",
        getComputedStyle(keys).display === "flex" && t.near(t.rect(keys.children[1]).top - t.rect(keys.children[0]).bottom, 4),
      );
      const step = t.q("#installation ol > li");
      const number = t.q("span[aria-hidden]", step);
      t.check(
        "a step's number stands above its title, on the same edge",
        t.near(t.rect(number).left, t.rect(t.q("h3", step)).left) && t.rect(number).bottom < t.rect(t.q("h3", step)).top,
      );
    },
  },
  {
    name: "wide screens: the tables are tables, and the steps' numbers hang in the margin",
    path,
    width: 1600,
    height: 1000,
    run: async (t) => {
      const api = t.q("#api table");
      t.check(
        "the API table is a table, its columns on the page's grid",
        getComputedStyle(api).display === "table" &&
          t
            .qa("thead th", api)
            .slice(0, 3)
            .map((th) => Math.round(t.rect(th).width))
            .join(",") === "168,248,112",
      );
      t.check(
        "the stacked names are hidden",
        t.qa("td span[aria-hidden]", api).every((s) => t.rect(s).width === 0),
      );
      const step = t.q("#installation ol > li");
      t.check(
        "a step's number hangs 40px left of its title, which shares the heading's edge",
        t.near(t.rect(t.q("h3", step)).left - t.rect(t.q("span[aria-hidden]", step)).left, 40) &&
          t.near(t.rect(t.q("h3", step)).left, t.rect(t.q("#installation h2")).left),
      );
    },
  },
  {
    name: "an address with no component is the 404 page",
    path,
    run: async (t) => {
      // The page streams before the name is checked, so the status stays 200 (Next under cache
      // components); what counts is what loads, and that search engines are told to skip it.
      const frame = document.createElement("iframe");
      frame.src = "/components/no-such-component";
      frame.style.cssText = "position: fixed; top: 0; left: 0; width: 800px; height: 600px";
      document.body.append(frame);
      const text = () => frame.contentDocument?.body?.innerText ?? "";
      const shown = await t.until(() => text().includes("This page could not be found"), 8000);
      t.check("a name with no page shows the 404 page", !!shown, text().slice(0, 80));
      const html = await (await fetch("/components/no-such-component")).text();
      t.check("marked noindex", html.includes('<meta name="robots" content="noindex"/>'));
      frame.remove();
    },
  },
];

export default cases;
