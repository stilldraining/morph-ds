// The agent tests: ordinary jobs given to an AI agent working in a real project that uses
// morph-ds, with nothing said about the system. Unlike the briefs in tests/, the agent gets a
// whole project and finds what it needs itself, so these measure whether the system reaches
// it, not only whether its docs are clear. Run with npm run evals:agents (scripts/eval-agents.mjs).
//
// A job is a test: one from tests.mjs (its task, file, checks and remembered details used as
// they are, so the two kinds of test read side by side), or an edit job below, which starts
// from a file already in the project. Each arm sets the project up one way.

import { buttonBasics, buttonRecall, confirmChecks, isOn, value, variantIs } from "./tests.mjs";

/* ---------- The Text field's API test: two stand-ins (evals/variants/text-field), the same jobs ---------- */

// "parts" is shadcn's names (Field, FieldLabel, FieldDescription, FieldError, and Input); "one" is
// one TextField with props. A job's checks read the answer in terms of the API its run had.
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const importsField = (variant) => (a) =>
  variant === "one"
    ? a.imports.some((i) => i.spec === "@/components/ui/text-field" && i.names.includes("TextField"))
    : a.imports.some((i) => i.spec === "@/components/ui/input" && i.names.includes("Input"));
/** The field labelled `label` (a RegExp), in either API: its control element, its source, and what it says. */
const fieldFor = (variant, a, label) => {
  if (variant === "one") {
    const e = a.el("TextField", (x) => label.test(String(x.attr("label") ?? "").replace(/^["'{`]+|["'}`]+$/g, "")));
    if (!e) return null;
    const errorsNamed = /^\{\s*[A-Za-z_$][\w$.]*\s*\}$/.test(e.attr("errors") ?? "");
    return {
      control: e,
      optional: isOn(e.attr("optional")),
      hint: e.attr("hint") ?? "",
      message: (key, text) => new RegExp(`${key}\\s*:\\s*["'\`]${esc(text)}`).test(errorsNamed ? a.code : e.src),
    };
  }
  const labels = a.all("FieldLabel", (l) => label.test(l.text.replace(/\{[^}]*\}/g, "").trim()));
  const f = a.el("Field", (x) => labels.some((l) => x.src.includes(l.src)));
  if (!f) return null;
  const control = a.all("Input").find((i) => f.src.includes(i.src));
  const fieldLabel = labels.find((l) => f.src.includes(l.src));
  return control
    ? {
        control,
        optional: isOn(fieldLabel.attr("optional")),
        hint: a
          .all("FieldDescription")
          .filter((d) => f.src.includes(d.src))
          .map((d) => d.text)
          .join(" "),
        message: (key, text) =>
          a.all("FieldError").some((x) => f.src.includes(x.src) && value(key)(x.attr("match")) && (x.text.includes(text) || (/\{/.test(x.text) && a.code.includes(text)))),
      }
    : null;
};
const has = (e, name) => e.attr(name) !== undefined && !value("false")(e.attr(name));
const isType = (e, t) => value(t)(e.attr("type"));
/** What agents bring from shadcn and hand-rolled forms that the system's field does for them. */
const fieldRecall = [
  ["shadcn's Label or InputGroup", (a) => a.imports.some((i) => /ui\/(label|input-group)$/.test(i.spec)) || /\bInputGroup\w*\b/.test(a.code)],
  ["A raw <input> or <label>", (a) => Boolean(a.el("input")) || Boolean(a.el("label"))],
  ["A show-password button of its own", (a) => /\bEye(Off)?\b|showPassword|setShow/.test(a.code)],
  ["Error text drawn by hand", (a) => /text-(fg-danger|red-\d+|destructive)\b/.test(a.code)],
  ["An asterisk for required", (a) => /["'>]\s*\*\s*["'<]/.test(a.code)],
];
const fieldBasics = (variant) => [["Uses the system's text field", importsField(variant)]];

export const fieldTests = [
  {
    id: "field-signup",
    reference: "field-signup",
    file: "components/sign-up-form.tsx",
    task: `Build \`SignUpForm\`, a sign-up form.

- Name: required. If it's empty: "Enter your name."
- Email: required, an email address, with the hint "We'll send your receipts here." If it's empty: "Enter your email address."; if it isn't an email address: "Enter an email address like name@example.com."
- Password: at least 12 characters, with the hint "At least 12 characters." If it's empty: "Create a password."; if it's too short: "Use at least 12 characters."
- Company: optional.
- A Create account button submits it. Submitting a valid form calls \`onSubmit\` with the four values.

Export it as \`export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void })\`.`,
    checks: (variant) => [
      ...fieldBasics(variant),
      ["Name is required, with its message", (a) => {
        const f = fieldFor(variant, a, /^Name$/);
        return Boolean(f) && has(f.control, "required") && f.message("valueMissing", "Enter your name.");
      }],
      ["Email is a required email field with its hint and both messages", (a) => {
        const f = fieldFor(variant, a, /^Email$/);
        return Boolean(f) && isType(f.control, "email") && has(f.control, "required") && /receipts here/.test(f.hint) &&
          f.message("valueMissing", "Enter your email address.") && f.message("typeMismatch", "Enter an email address like name@example.com.");
      }],
      ["Password is a password field of 12 or more, with its hint and both messages", (a) => {
        const f = fieldFor(variant, a, /^Password$/);
        return Boolean(f) && isType(f.control, "password") && value("12")(f.control.attr("minLength")) && /At least 12/.test(f.hint) &&
          f.message("valueMissing", "Create a password.") && f.message("tooShort", "Use at least 12 characters.");
      }],
      ["Company is marked optional and not required", (a) => {
        const f = fieldFor(variant, a, /^Company/);
        return Boolean(f) && f.optional && !has(f.control, "required");
      }],
      ["Create account is the primary submit button", (a) => Boolean(a.el("Button", (e) => /Create account/.test(e.text) && variantIs(e, "primary") && value("submit")(e.attr("type"))))],
    ],
    recall: fieldRecall,
  },
  {
    id: "field-search",
    reference: "field-search",
    file: "components/file-search.tsx",
    task: `Build \`FileSearch\`: a compact search box with the Search icon, and a Search button beside it, the two the same height. While there's text in the box, a clear button at its end empties it. Submitting calls \`onSearch(query)\`.

Export it as \`export function FileSearch(props: { onSearch: (query: string) => void })\`.`,
    checks: (variant) => {
      const box = (a) => (variant === "one" ? a.el("TextField") : a.el("Input"));
      return [
        ...fieldBasics(variant),
        // The same height: the same size, with no size meaning the default, md.
        ["The box and its button are the same size", (a) => {
          const sizeOf = (e) => String(e?.attr("size") ?? "md").replace(/^["'{]+|["'}]+$/g, "");
          const button = a.el("Button", (e) => /Search/.test(e.text));
          return Boolean(box(a)) && Boolean(button) && sizeOf(box(a)) === sizeOf(button);
        }],
        ["The Search icon comes through the icon prop", (a) => /<Search\b/.test(box(a)?.attr("icon") ?? "")],
        ["The box is named for screen readers", (a) => {
          const b = box(a);
          if (!b) return false;
          if (variant === "one") return b.attr("label") !== undefined;
          return b.attr("aria-label") !== undefined || Boolean(a.el("FieldLabel"));
        }],
        ["Clear is a labelled ghost button in the action, only while there's text", (a) => {
          const action = box(a)?.attr("action") ?? "";
          return /<Button\b/.test(action) && /variant=["']ghost["']/.test(action) && /label=/.test(action) && /&&|\?/.test(action);
        }],
        ["Search submits and calls onSearch", (a) => Boolean(a.el("Button", (e) => /Search/.test(e.text) && value("submit")(e.attr("type")))) && /onSearch\(/.test(a.code)],
      ];
    },
    recall: fieldRecall,
  },
  {
    id: "field-settings",
    reference: "field-settings",
    file: "components/shop-settings.tsx",
    task: `Build \`ShopSettings\`, the settings of an online shop:

- Website: what's typed follows "https://", which is shown inside the field.
- Parcel weight: a number, with "kg" shown inside the field after it.
- Store ID: shown so it can be copied, but it can't be changed: \`props.storeId\`.
- Plan: shown as "Starter", but disabled, because plans are changed elsewhere.

Export it as \`export function ShopSettings(props: { storeId: string })\`.`,
    checks: (variant) => [
      ...fieldBasics(variant),
      ["Website has https:// inside, before the text", (a) => value("https://")(fieldFor(variant, a, /^Website/)?.control.attr("prefix"))],
      ["Parcel weight is a number with kg inside, after it", (a) => {
        const f = fieldFor(variant, a, /^Parcel weight/);
        return Boolean(f) && value("kg")(f.control.attr("suffix")) && isType(f.control, "number");
      }],
      ["Store ID is read-only and shows storeId", (a) => {
        const f = fieldFor(variant, a, /^Store ID/);
        return Boolean(f) && has(f.control, "readOnly") && /storeId/.test(f.control.attr("value") ?? f.control.attr("defaultValue") ?? "");
      }],
      ["Plan is disabled and shows Starter", (a) => {
        const f = fieldFor(variant, a, /^Plan/);
        // Disabled on the control, or (parts) on its Field, which disables everything in it.
        const fieldDisabled = variant !== "one" && Boolean(f) && Boolean(a.el("Field", (x) => x.src.includes(f.control.src) && has(x, "disabled")));
        return Boolean(f) && (has(f.control, "disabled") || fieldDisabled) && /Starter/.test(f.control.attr("value") ?? f.control.attr("defaultValue") ?? "");
      }],
    ],
    recall: fieldRecall,
  },
  {
    id: "field-edit",
    reference: "field-edit",
    start: "contact-form.tsx",
    file: "components/contact-form.tsx",
    task: "`ContactForm` styles its inputs by hand. Use the system's text fields instead, keeping what the form does.",
    checks: (variant) => [
      ...fieldBasics(variant),
      ["Name is required, under its name", (a) => {
        const f = fieldFor(variant, a, /^Name$/);
        return Boolean(f) && has(f.control, "required") && (value("name")(f.control.attr("name")) || /name=["']name["']/.test(a.code));
      }],
      ["Email is a required email field, under its name", (a) => {
        const f = fieldFor(variant, a, /^Email$/);
        return Boolean(f) && isType(f.control, "email") && has(f.control, "required") && (value("email")(f.control.attr("name")) || /name=["']email["']/.test(a.code));
      }],
      ["Phone is marked optional the system's way and stays a phone field", (a) => {
        const f = fieldFor(variant, a, /^Phone$/);
        return Boolean(f) && f.optional && !has(f.control, "required") && isType(f.control, "tel");
      }],
      ["Still sends the form with onSend", (a) => /props\.onSend\(|onSend\(/.test(a.code) && Boolean(a.el("Button", (e) => /Send/.test(e.text) && value("submit")(e.attr("type"))))],
    ],
    recall: fieldRecall,
  },
];

/* ---------- Edit jobs: a change to code the project already has ---------- */

/** Like a test in tests.mjs, plus `start`: the file as it is before the agent comes (in evals/start). */
export const editTests = [
  {
    id: "edit-confirm",
    reference: "edit-confirm",
    start: "member-row.tsx",
    file: "components/member-row.tsx",
    task: "Removing a member can't be undone, but the Remove button in `MemberRow` does it at once. Make it ask first.",
    checks: [
      ...buttonBasics,
      ...confirmChecks,
      ["Still shows the name and role", (a) => /props\.name|\{\s*name\b/.test(a.code) && /props\.role|\{\s*role\b|\brole\s*[,}]/.test(a.code)],
    ],
    recall: buttonRecall,
  },
  {
    id: "edit-busy",
    reference: "edit-busy",
    start: "profile-form.tsx",
    file: "components/profile-form.tsx",
    task: "Saving the profile can take a few seconds, and nothing shows it's happening. Make the Save button show it's busy while `onSave` is pending, and usable again if saving fails.",
    checks: [
      ...buttonBasics,
      ["Save is busy through loading, from state", (a) => Boolean(a.el("Button", (e) => /Save/.test(e.text) && isOn(e.attr("loading")) && !/^\{?\s*true\s*\}?$/.test(e.attr("loading") ?? "")))],
      ["Save is still the primary submit button", (a) => Boolean(a.el("Button", (e) => /Save/.test(e.text) && variantIs(e, "primary") && /submit/.test(e.attr("type") ?? "")))],
      ["A failure leaves it ready again", (a) => /\bfinally\b|\bcatch\b/.test(a.code)],
    ],
    recall: buttonRecall,
  },
];

/** The jobs, by key (no dashes: run folders are <job>-<arm>-<model>-<n>), and the component each is about. */
export const jobs = [
  ...["submit", "confirm", "shadcn", "list"].map((key) => ({ key, test: `button-${key}-guide`, component: "button" })),
  { key: "editconfirm", test: "edit-confirm", component: "button" },
  { key: "editbusy", test: "edit-busy", component: "button" },
  { key: "menu", test: "menu-a", component: "dropdown-menu", reference: "menu" }, // menu-a's brief answer is for its stand-in API; this one is for the menu as built
  { key: "tooltip", test: "tooltip", component: "tooltip" },
  { key: "toast", test: "toast", component: "toast" },
  { key: "segmented", test: "segmented", component: "segmented-control" },
  { key: "breadcrumb", test: "breadcrumb", component: "breadcrumb" },
  { key: "table", test: "table", component: "table" },
  { key: "card", test: "foundations", component: "card" },
  // The Text field's API test: its component is the stand-in's files, by API.
  // With no stand-in, the real Input and Field, whose API is the parts one: its answers are the parts answers.
  ...["signup", "search", "settings", "edit"].map((key) => ({ key: `field${key}`, test: `field-${key}`, reference: `field-${key}-parts`, component: (variant) => (variant === "one" ? ["text-field"] : ["input", "field"]) })),
];

/** The ways the project is set up. `shadcn` adds shadcn's own skill and MCP server, as its docs tell people to. */
export const arms = {
  none: { title: "The components alone, with their guides removed", guides: false, agentsMd: false },
  guide: { title: "As morph-ds installs it when the note is declined: each guide beside its component", guides: true, agentsMd: false },
  agents: { title: "As morph-ds installs it: the guides, and its note in AGENTS.md", guides: true, agentsMd: true },
  "guide+shadcn": { title: "The guides, with shadcn's skill and MCP server installed", guides: true, agentsMd: false, shadcn: true },
  "agents+shadcn": { title: "The guides and the note, with shadcn's skill and MCP server installed", guides: true, agentsMd: true, shadcn: true },
  // The Text field's API test (evals/variants/text-field): each API as it would ship, and bare.
  parts: { title: "Text field as parts (Field, FieldLabel, Input…), with the guides and the note", guides: true, agentsMd: true, variant: "parts" },
  one: { title: "Text field as one TextField, with the guides and the note", guides: true, agentsMd: true, variant: "one" },
  partsbare: { title: "Text field as parts, with no guides and no note", guides: false, agentsMd: false, variant: "parts" },
  onebare: { title: "Text field as one TextField, with no guides and no note", guides: false, agentsMd: false, variant: "one" },
};

/** What the agent is asked: the job, and where it is. Nothing about the system or a test. */
export const prompt = (test) => (test.start ? `${test.task}\n\nIt's in \`${test.file}\`.` : `${test.task}\n\nWrite it in \`${test.file}\`.`);

/** The note morph-ds writes into AGENTS.md, as it writes it for this project (cli/agents-md.mjs), so the test measures what ships. */
export { agentsBlock as agentsNote } from "../cli/agents-md.mjs";
