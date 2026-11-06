// The recipes (recipes/<id>.tsx), each on its page in app/recipes: that each whole screen works as
// its write-up says. Each run is a function that runs in the page with `t`, the helpers in
// scripts/test-behaviour.mjs.

const cases = [
  {
    name: "app shell: one main, the current place marked, the page's one primary",
    path: "/recipes/app-shell",
    run: async (t) => {
      t.check("there's exactly one main landmark", t.qa("main").length === 1, t.qa("main").length);
      const current = t.qa('nav[aria-label="Main"] [aria-current=page]').map((a) => a.textContent.trim());
      t.check("Projects is the current place, and only it", current.length === 1 && current[0].startsWith("Projects"), current);
      t.check("one h1, the page's title", t.qa("h1").length === 1 && t.q("h1").textContent === "Atlas");
      const actions = t.qa("a").filter((a) => /New task|Settings/.test(a.textContent) && a.closest("header"));
      t.check("its actions go somewhere, so they're links", actions.length === 2, actions.map((a) => a.textContent));
    },
  },
  {
    name: "settings: an error the server returns lands on its field and clears as you type",
    path: "/recipes/settings-page",
    run: async (t) => {
      // Types as React sees typing: the value, then an input event.
      const fillIn = (el, value) => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
      };
      const email = t.q('input[name="email"]');
      fillIn(email, "taken@example.com");
      await t.click(t.byText("button", "Save profile"));
      const said = await t.until(() => t.byText("*", "Another account uses that email address"), 3000);
      t.check("the field says the email is taken", !!said && email.getAttribute("aria-invalid") === "true", email.getAttribute("aria-invalid"));
      fillIn(email, "ada@example.org");
      await t.until(() => email.getAttribute("aria-invalid") !== "true", 1000);
      t.check("typing clears it", email.getAttribute("aria-invalid") !== "true");
      await t.click(t.byText("button", "Save profile"));
      t.check("saving says so", !!(await t.until(() => t.byText("*", "Profile saved"), 3000)));
    },
  },
  {
    name: "settings: a toggle reads out as pressed; deleting asks in place, focus following",
    path: "/recipes/settings-page",
    run: async (t) => {
      const toggles = t.qa("button[aria-pressed]");
      t.check("two toggles, the first on", toggles.length === 2 && toggles[0].getAttribute("aria-pressed") === "true" && toggles[1].getAttribute("aria-pressed") === "false", toggles.map((b) => b.getAttribute("aria-pressed")));
      await t.click(toggles[1]);
      t.check("pressing turns it on", toggles[1].getAttribute("aria-pressed") === "true");
      // Below the fold: scroll it into view first, as a person would.
      t.byText("button", "Delete account").scrollIntoView({ block: "center" });
      await t.click(t.byText("button", "Delete account"));
      const keep = await t.until(() => t.byText("button", "Keep"));
      t.check("the question replaces the button, focus on Keep", !!keep && document.activeElement === keep, t.active());
      t.check("the danger button commits", !!t.q('[role=group][aria-label="Delete account"]') && !!t.byText("button", "Delete"));
      await t.press("Enter");
      const back = await t.until(() => t.byText("button", "Delete account"));
      t.check("Keep puts the button back, with focus", !!back && document.activeElement === back, t.active());
      t.check("one primary on the page", t.qa("[data-variant=primary]").length === 1, t.qa("[data-variant=primary]").map((b) => b.textContent));
    },
  },
  {
    name: "sign-up: the browser's checks with the system's words, then what replaces the form",
    path: "/recipes/sign-up-form",
    run: async (t) => {
      // Types as React sees typing: the value, then an input event.
      const fillIn = (el, value) => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
      };
      await t.click(t.byText("button", "Create account"));
      t.check("an empty form says what's missing", !!(await t.until(() => t.byText("*", "Enter your name."))) && !!t.byText("*", "Choose a password."));
      t.check("and focuses the first field that fails", document.activeElement === t.q('input[name="name"]'), t.active());
      fillIn(t.q('input[name="name"]'), "Grace Hopper");
      fillIn(t.q('input[name="email"]'), "grace@example.com");
      // A password typed, key by key: the browser only says it's too short when a person typed it.
      const type = async (el, text) => {
        el.focus();
        el.select();
        for (const key of text) await t.press(key);
      };
      await type(t.q('input[name="password"]'), "short");
      await t.click(t.byText("button", "Create account"));
      t.check("a short password says how long", !!(await t.until(() => t.byText("*", "Use at least 12 characters."))));
      await type(t.q('input[name="password"]'), "correct horse battery");
      await t.click(t.byText("button", "Create account"));
      const done = await t.until(() => t.byText("h1", "Check your email"), 3000);
      t.check("when it's done, the next step replaces the form and takes focus", !!done && document.activeElement === done, t.active());
    },
  },
  {
    name: "list: a row's actions, a change undone from the toast, and an empty filter",
    path: "/recipes/list-page",
    run: async (t) => {
      const row = (id) => t.qa("tbody tr").find((r) => r.textContent.startsWith(id));
      const status = (id) => row(id)?.children[3].textContent;
      const act = async (id, item) => {
        await t.click(t.q(`button[aria-label="Actions for ${id}"]`));
        const it = await t.until(() => t.byText("[role=menuitem]", item));
        await t.click(it);
      };
      t.check("each row's menu is named for its row", t.qa('button[aria-label^="Actions for INV-"]').length === 5);
      await act("INV-1042", "Mark as paid");
      t.check("marking it paid changes it at once", status("INV-1042") === "Paid", status("INV-1042"));
      const undo = await t.until(() => t.byText("button", "Undo"));
      t.check("with Undo in a toast", !!undo);
      await t.click(undo);
      t.check("Undo puts it back", (await t.until(() => status("INV-1042") === "Unpaid")) === true, status("INV-1042"));
      await t.click(t.byText("[role=radio]", "Unpaid"));
      t.check("the filter shows only what's unpaid", t.qa("tbody tr").length === 2, t.qa("tbody tr").length);
      await act("INV-1042", "Mark as paid");
      await act("INV-1041", "Mark as paid");
      const empty = await t.until(() => t.byText("h2", "No unpaid invoices"));
      t.check("an empty filter says so, with the way out, and no empty table", !!empty && !t.q("table") && !!t.byText("button", "Show all invoices"));
      await t.click(t.byText("button", "Show all invoices"));
      t.check("which shows them all again", t.qa("tbody tr").length === 5);
    },
  },
];

export default cases;
