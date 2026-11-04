// The component page (/components/button): every place it uses an interactive component, so
// a change to one is checked where people meet it, not only on its bench. Each run is a
// function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/components/button";

const cases = [
  {
    name: "the install pill's tooltip, and copying the prompt",
    path,
    run: async (t) => {
      const shown = (text) => t.qa("[role=tooltip]").find((e) => e.textContent.startsWith(text) && t.rect(e).width > 0 && +getComputedStyle(e.parentElement).opacity > 0);
      const pill = t.qa("span[tabindex='0']").find((e) => e.textContent.includes("Install"));
      const pr = t.rect(pill);
      await t.move(pr.left + 10, pr.top + pr.height / 2);
      const tip = await t.until(() => shown("Run this in your project"), 1500);
      await t.wait(250);
      t.check("hovering the install pill shows its tooltip", !!tip);
      t.check("below it, lined up with its start edge", !!tip && t.near(t.rect(tip).top - pr.bottom, 6) && t.near(t.rect(tip).left, pr.left), tip && [t.rect(tip).top - pr.bottom, t.rect(tip).left - pr.left]);
      await t.move(5, 5);
      await t.click(t.byText("button", "Copy prompt"));
      const text = await navigator.clipboard.readText().catch(() => "");
      t.check("Copy prompt copies the install command and the guide", text.includes("install it with `npx morph-ds add button`") && text.includes("## Not what you may remember"), text.slice(0, 80));
      const toastEl = await t.until(() => t.qa("[data-toast]").find((e) => e.textContent.includes("Prompt copied")), 1500);
      t.check("and says so in a toast", !!toastEl);
    },
  },
  {
    name: "the AI menu's View as Markdown is a link to the guide, in a new tab",
    path,
    run: async (t) => {
      const chevron = t.q('[aria-label="More ways to hand this to an AI"]');
      await t.click(chevron);
      await t.wait(300);
      // Not clicked: it would open a tab the test can't close. What it opens is fetched instead.
      const link = t.byText("[role=menuitem]", "View as Markdown");
      t.check("a menu item that's a real link to the guide, opening a new tab", link?.tagName === "A" && link.getAttribute("href") === "/guides/button.md" && link.target === "_blank", link?.outerHTML.slice(0, 120));
      const response = await fetch("/guides/button.md");
      const text = await response.text();
      t.check("the address serves the guide as Markdown, for the browser to show", response.ok && /^text\/(markdown|plain)/.test(response.headers.get("content-type") ?? "") && text.includes("## Not what you may remember"), response.headers.get("content-type"));
      await t.press("Escape");
      await t.until(() => !t.q("[role=menu]"), 1500);
      t.check("Esc closes the menu, focus back on its button", !t.q("[role=menu]") && document.activeElement === chevron, t.active());
    },
  },
  {
    name: "the stage: its segmented controls and state menu change the preview",
    path,
    run: async (t) => {
      const group = (name) => t.qa(`[role=radiogroup][aria-label="${name}"]`).find((g) => t.rect(g).width > 0);
      const stageCode = () => t.qa("pre").map((p) => p.textContent).join(" ");
      const danger = t.q('[role=radio][aria-label="Danger"]', group("Variant"));
      await t.click(danger);
      await t.wait(300);
      t.check("choosing Danger checks it", danger.getAttribute("aria-checked") === "true");
      t.check("and the preview's code follows", stageCode().includes('variant="danger"'), stageCode().slice(0, 120));
      // It holds every state's label (so its width never changes) and shows the current one: innerText is what can be seen.
      const stateTrigger = t.qa("button[aria-haspopup=menu]").find((b) => t.rect(b).width > 0 && b.textContent.includes("Pressed"));
      const shownState = () => stateTrigger.innerText.trim();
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
      const commands = t.qa("pre").map((p) => p.textContent).join(" ");
      t.check("choosing npm shows its command", commands.includes("npx morph-ds add button") && !commands.includes("shadcn"), commands.slice(0, 100));
      let saved = null;
      try {
        saved = localStorage.getItem("morph-ds:package-manager");
      } catch {}
      t.check("and remembers it", saved === "npm", saved);
      const how = group("How to install");
      await t.click(t.byText("[role=radio]", "Manual", how));
      await t.wait(300);
      t.check("Manual lists the files to copy", t.qa("code").some((c) => c.textContent === "components/ui/button.tsx"));
    },
  },
  {
    name: "the sidebar: Ctrl B hides it and brings it back (this page's sidebar has no rail)",
    path,
    run: async (t) => {
      const nav = t.q('nav[aria-label="Library"]');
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
      t.check("a bottom sheet named Library, full of links", !!sheet && document.getElementById(sheet.getAttribute("aria-labelledby") ?? "")?.textContent === "Library" && t.qa("a", sheet).length > 10 && t.near(t.rect(sheet).top, 56));
      await t.press("Escape");
      await t.until(() => !t.q("[role=dialog]"), 1500);
      t.check("Esc closes it, focus back on its button", !t.q("[role=dialog]") && document.activeElement === open, t.active());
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
