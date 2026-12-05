// The text field (components/ui/input.tsx and field.tsx) on its bench, app/test/field.
// Each run is a function that runs in the page with `t`, the helpers in scripts/test-behaviour.mjs.
const path = "/test/field";

/** Helpers shared by the cases, added to `t` in the page. */
const setup = (t) => {
  t.input = (name) => t.q(`[name="${name}"]`);
  t.fieldOf = (name) => t.input(name).closest(".field-frame").parentElement;
  t.errors = (name) => t.qa(".text-fg-danger", t.fieldOf(name)).map((e) => e.textContent.trim());
  // Long enough for an error to come or go in full: the words fade, then the space closes before they unmount.
  t.settle = () => t.wait(700);
  // Puts a value in as typing would: React hears it, and Base UI marks the field changed.
  t.fill = async (name, value) => {
    const el = typeof name === "string" ? t.input(name) : name;
    el.focus();
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    await t.wait(60);
  };
};

/** A case's run as the runner sends it to the page: the helpers' source, then the case's, since only source crosses over. */
const withSetup = (body) => new Function("t", `return (async () => { (${setup.toString()})(t); return (${body.toString()})(t); })();`);

const cases = [
  {
    name: "a field: label, hint and error tied to the input; sizes beside the Button; what sits inside",
    path,
    run: withSetup(async (t) => {
      const email = t.input("email");
      t.check("the label names the input", t.q(`label[for="${email.id}"]`)?.textContent === "Email", t.q(`label[for="${email.id}"]`)?.textContent);
      const described = (email.getAttribute("aria-describedby") ?? "").split(/\s+/).map((id) => document.getElementById(id)?.textContent.trim());
      t.check("the hint describes it", described.includes("We'll send your receipts here."), described);
      t.check("no error, and not invalid, before it has been checked", t.errors("email").length === 0 && email.getAttribute("aria-invalid") !== "true");
      t.check('"(optional)" is part of the optional field\'s label', t.q(`label[for="${t.input("company").id}"]`)?.textContent === "Company (optional)", t.q(`label[for="${t.input("company").id}"]`)?.textContent);
      const rows = t.qa("#sizes > div").map((row) => [...row.children].map((c) => Math.round(t.rect(c).height)).join("/"));
      t.check("sizes sm 32, md 40, lg 48, each the height of the Button beside it", rows.join() === "32/32,40/40,48/48", rows);
      t.check("text before and after sits inside the frame", t.input("website").previousElementSibling?.textContent === "https://" && t.input("weight").nextElementSibling?.textContent === "kg");
      const frame = (name) => getComputedStyle(t.input(name).closest(".field-frame"));
      t.check("at rest: the input fill and the 3:1 edge", frame("company").backgroundColor === "rgb(24, 24, 26)" && frame("company").borderTopColor === "rgb(119, 119, 122)", [frame("company").backgroundColor, frame("company").borderTopColor]);
      t.check("read-only and disabled are see-through, with a hairline edge", ["storeId", "plan"].every((n) => frame(n).backgroundColor === "rgba(0, 0, 0, 0)" && frame(n).borderTopColor !== "rgb(119, 119, 122)"));
      t.check("a disabled Field disables its input", t.input("plan").disabled);
      const typed = getComputedStyle(email);
      t.check("what's typed is 14px at weight 400", typed.fontSize === "14px" && typed.fontWeight === "400", [typed.fontSize, typed.fontWeight]);
    }),
  },
  {
    name: "checks on leaving the field, then live; a FieldError with no match covers only what no other names",
    path,
    run: withSetup(async (t) => {
      await t.fill("email", "ada@");
      t.check("nothing shows while it's being typed", t.errors("email").length === 0);
      await t.press("Tab");
      await t.wait(500);
      t.check("leaving it shows the error for the check that failed", t.errors("email").join() === "Enter an email address like name@example.com.", t.errors("email"));
      t.check("and marks it invalid", t.input("email").getAttribute("aria-invalid") === "true");
      const described = (t.input("email").getAttribute("aria-describedby") ?? "").split(/\s+/).map((id) => document.getElementById(id)?.textContent.trim());
      t.check("the error describes the input too, after the hint", described.length === 2 && described[1] === "Enter an email address like name@example.com.", described);
      await t.fill("email", "ada@example.com");
      await t.settle();
      t.check("once shown, it clears as soon as it's fixed, without leaving", t.errors("email").length === 0 && t.input("email").getAttribute("aria-invalid") !== "true", t.errors("email"));
      await t.fill("username", "a b");
      await t.press("Tab");
      await t.wait(500);
      t.check("a check of its own shows its own message, and only that", t.errors("username").join() === "Use no spaces.", t.errors("username"));
    }),
  },
  {
    name: "submitting: every error shows, no browser bubble, the first field takes focus; then it sends",
    path,
    run: withSetup(async (t) => {
      await t.click(t.byText("button", "Create account"));
      await t.wait(500);
      t.check("each required field shows its error", [t.errors("name"), t.errors("email"), t.errors("password")].map((e) => e.join()).join("|") === "Enter your name.|Enter your email address.|Create a password.", [t.errors("name"), t.errors("email"), t.errors("password")]);
      t.check("focus moves to the first field that failed", document.activeElement === t.input("name"), t.active());
      t.check("nothing is sent", t.q("#sent").textContent === "");
      await t.fill("name", "Ada");
      await t.settle();
      t.check("after a submit, fixing a field clears its error as it's typed", t.errors("name").length === 0, t.errors("name"));
      await t.fill("email", "ada@example.com");
      await t.fill("password", "correct horse battery");
      await t.fill("username", "taken");
      await t.click(t.byText("button", "Create account"));
      await t.wait(500);
      t.check("an error from outside (invalid) shows the catch-all message", t.errors("username").join() === "That username is taken. Try another.", t.errors("username"));
      await t.fill("username", "ada");
      await t.settle();
      t.check("and changing the field clears it", t.errors("username").length === 0, t.errors("username"));
      await t.click(t.byText("button", "Create account"));
      await t.wait(300);
      t.check("a valid form sends", t.q("#sent").textContent.startsWith("name=Ada&email=ada@example.com"), t.q("#sent").textContent);
    }),
  },
  {
    name: "a password's own reveal; a clear action that shows with text",
    path,
    run: withSetup(async (t) => {
      const reveal = () => t.q("button", t.input("password").closest(".field-frame"));
      t.check("a password field has its own Show password button", reveal()?.getAttribute("aria-label") === "Show password" && t.input("password").type === "password");
      await t.click(reveal());
      t.check("pressing it shows the password, and offers to hide it", t.input("password").type === "text" && reveal().getAttribute("aria-label") === "Hide password");
      const search = t.q('[aria-label="Search files"]');
      t.check("no clear button while the search is empty", !t.q('[aria-label="Clear search"]'));
      await t.fill(search, "report");
      t.check("one appears with text", !!t.q('[aria-label="Clear search"]'));
      await t.click(t.q('[aria-label="Clear search"]'));
      t.check("and empties it", search.value === "" && !t.q('[aria-label="Clear search"]'));
    }),
  },
  {
    name: "focus: the ring sits on the edge, violet, and red while the field is invalid",
    path,
    run: withSetup(async (t) => {
      await t.click(t.input("company"));
      const ring = (name) => { const s = getComputedStyle(t.input(name).closest(".field-frame")); return [s.outlineStyle, s.outlineWidth, s.outlineOffset, s.outlineColor].join(" "); };
      t.check("a click shows the ring, 2px on the edge", ring("company") === "solid 2px 0px rgb(154, 149, 255)", ring("company"));
      await t.fill("email", "ada@");
      await t.press("Tab");
      await t.wait(400);
      await t.click(t.input("email"));
      t.check("on an invalid field it's the danger colour, with the danger edge", ring("email") === "solid 2px 0px rgb(255, 131, 130)" && getComputedStyle(t.input("email").closest(".field-frame")).borderTopColor === "rgb(255, 131, 130)", ring("email"));
    }),
  },
  {
    name: "an error's motion: the space opens, then the words follow; leaving, the words go first",
    path,
    run: withSetup(async (t) => {
      const space = () => t.q(".-mt-related", t.fieldOf("name"));
      const words = () => t.q(".text-fg-danger", t.fieldOf("name"));
      const record = async (ms) => {
        const out = [];
        const end = performance.now() + ms;
        while (performance.now() < end) {
          await t.frame();
          out.push({ h: space() ? t.rect(space()).height : 0, o: words() ? t.look(words()).opacity : null, y: words() ? t.rect(words()).top - t.rect(t.input("name").closest(".field-frame")).bottom : null });
        }
        return out;
      };
      await t.fill("name", "x");
      await t.fill("name", "");
      t.input("company").focus();
      const arrive = await record(600);
      const opening = arrive.filter((f) => f.h > 2 && f.h < 26);
      t.check("the space opens over several frames", opening.length >= 5, opening.length);
      t.check("the words wait while the space opens", opening.slice(0, 3).every((f) => (f.o ?? 0) < 0.05), opening.slice(0, 3));
      const last = arrive[arrive.length - 1];
      t.check("then they settle 8px under the field, fully shown", t.near(last.h, 28) && last.o === 1 && t.near(last.y, 8), last);
      const moving = arrive.filter((f) => f.o > 0.05 && f.o < 0.95).map((f) => f.y);
      t.check("and they move down into place as they fade in", moving.length > 1 && moving[0] < moving[moving.length - 1], moving);
      await t.fill("name", "Ada");
      const leave = await record(600);
      const fading = leave.filter((f) => f.o !== null && f.o > 0.01 && f.o < 0.99);
      t.check("leaving, the words fade while the space holds", fading.length > 2 && fading.every((f) => t.near(f.h, 28)), fading.slice(0, 4));
      const closing = leave.filter((f) => f.h > 1 && f.h < 27);
      t.check("then the space closes smoothly, with the words already gone", closing.length >= 5 && closing.every((f) => f.o === null || f.o < 0.01), closing.length);
      t.check("and the field is back to its own height", t.near(leave[leave.length - 1].h, 0) && t.errors("name").length === 0);
    }),
  },
  {
    name: "reduced motion: the space opens at once, the words only fade, and the space waits for them to go",
    path,
    reduce: true,
    run: withSetup(async (t) => {
      const space = () => t.q(".-mt-related", t.fieldOf("name"));
      const words = () => t.q(".text-fg-danger", t.fieldOf("name"));
      await t.fill("name", "x");
      await t.fill("name", "");
      t.input("company").focus();
      await t.frame();
      await t.frame();
      t.check("the space is open at once", !!space() && t.near(t.rect(space()).height, 28), space() && t.rect(space()).height);
      await t.wait(400);
      t.check("the words end where they rest, not moved", words() && t.look(words()).y === 0 && t.look(words()).opacity === 1, words() && t.look(words()));
      await t.fill("name", "Ada");
      const frames = [];
      const end = performance.now() + 300;
      while (performance.now() < end) {
        await t.frame();
        frames.push({ h: space() ? t.rect(space()).height : 0, o: words() ? t.look(words()).opacity : null });
      }
      t.check("the space holds while the words fade", frames.filter((f) => f.o !== null && f.o > 0.05).every((f) => t.near(f.h, 28)), frames.slice(0, 6));
      t.check("then it closes", t.near(frames[frames.length - 1].h, 0), frames[frames.length - 1]);
    }),
  },
];

export default cases;
