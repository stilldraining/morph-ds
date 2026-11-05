// The AI tests. Each one becomes evals/tests/<id>.md (npm run evals:build), a file
// you give to a fresh agent. Its reply is saved in evals/runs/<id>/ and scored by
// npm run evals:score against the checks here.
//
// A test has:
//   docs     what the agent is given: "llms" (public/llms.txt as it is), "llms+<file>"
//            (llms.txt plus a section from evals/docs, for an API not built yet), "guide:<stem>"
//            (one component's AI guide alone, public/guides/<stem>.md), or "none".
//   stub     for an API not built yet: the typed stand-in its import resolves to.
//   task     what to build, in plain words. The same task is used across API variants.
//   checks   [label, (a) => boolean]: what a correct answer contains. `a` is the parsed
//            answer (see scripts/score-evals.mjs): a.el(tag, test?), a.all(tag, test?),
//            a.imports, a.code; each element has .attr(name), .text and .src.
//   recall   [label, (a) => boolean]: details that exist elsewhere but not in this system,
//            written from memory. Counted, not failed.
//   family   for the no-docs test: which API shape the answer reached for.

const MENU_TASK = `Build \`FileActions\`, the actions menu on a row in a file list.

- The trigger is an icon-only ghost button labelled "More actions", showing the Ellipsis icon.
- Edit (Pencil icon, shortcut ⌘E on a Mac and Ctrl+E elsewhere) calls \`onEdit\`.
- Duplicate (Copy icon, ⌘D or Ctrl+D) calls \`onDuplicate\`.
- Share (Share icon) opens a submenu with Copy link (calls \`onCopyLink\`) and Email (calls \`onEmail\`).
- A separator, then a group labelled "View" with one tick, "Show hidden files", kept in the component's state and off to start.
- A group labelled "Sort by" with one choice of Name, Date modified or Size, kept in the component's state, Name to start.
- A separator, then Archive, shown but disabled, then Delete (Trash2 icon) in the danger style, calling \`onDelete\`.

Export it as \`export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void })\`.`;

const says = (s) => (a) => a.code.includes(s);
const value = (v) => (x) => x !== undefined && String(x).replace(/^["'`{]+|["'`}]+$/g, "").trim() === v;

/** Checks for the composed variants, A (DropdownMenu…) and C (Menu…). */
const composedChecks = (P, from) => [
  ["Imports the menu from the system", (a) => a.imports.some((i) => i.spec === from)],
  ["Trigger wraps a ghost icon Button labelled More actions", (a) =>
    // The label written on the Button, or handed to it by a trigger component of the answer's own.
    Boolean(a.el(`${P}Trigger`)) &&
    Boolean(a.el("Button", (e) => value("ghost")(e.attr("variant")) && /Ellipsis/.test(e.attr("icon") ?? "") && e.attr("label") !== undefined)) &&
    /label=["'{`]*More actions/.test(a.code)],
  ["Edit has the mod+E shortcut and calls onEdit", (a) =>
    Boolean(a.el(`${P}Item`, (e) => /\bEdit\b/.test(e.text) && /["']mod["']\s*,\s*["']e["']/i.test(e.attr("shortcut") ?? "") && /onEdit/.test(e.attr("onSelect") ?? "")))],
  ["Duplicate has the mod+D shortcut", (a) => Boolean(a.el(`${P}Item`, (e) => /Duplicate/.test(e.text) && /["']mod["']\s*,\s*["']d["']/i.test(e.attr("shortcut") ?? "")))],
  ["Share is a submenu with Copy link and Email", (a) =>
    Boolean(a.el(`${P}Sub`)) && Boolean(a.el(`${P}SubTrigger`, (e) => /Share/.test(e.text))) &&
    Boolean(a.el(`${P}SubContent`, (e) => /Copy link/.test(e.text) && /Email/.test(e.text)))],
  ["A View label and a Show hidden files tick bound to state", (a) =>
    Boolean(a.el(`${P}Label`, (e) => /View/.test(e.text))) &&
    Boolean(a.el(`${P}CheckboxItem`, (e) => /Show hidden files/.test(e.text) && e.attr("checked") !== undefined && e.attr("onCheckedChange") !== undefined))],
  ["A Sort by label and a radio group of three bound to state", (a) =>
    Boolean(a.el(`${P}Label`, (e) => /Sort by/.test(e.text))) &&
    Boolean(a.el(`${P}RadioGroup`, (e) => e.attr("value") !== undefined && e.attr("onValueChange") !== undefined)) &&
    // Three written out, or one mapped over a list of the three.
    (a.all(`${P}RadioItem`).length === 3 ||
      (a.all(`${P}RadioItem`).length === 1 && /\.map\(/.test(a.code) && ["Name", "Date modified", "Size"].every((l) => new RegExp(`["'\`]${l}["'\`]`).test(a.code))))],
  ["At least two separators", (a) => a.all(`${P}Separator`).length >= 2],
  ["Archive is disabled", (a) => Boolean(a.el(`${P}Item`, (e) => /Archive/.test(e.text) && e.attr("disabled") !== undefined && !value("false")(e.attr("disabled"))))],
  ["Delete is a danger item calling onDelete", (a) =>
    Boolean(a.el(`${P}Item`, (e) => /Delete/.test(e.text) && value("danger")(e.attr("variant")) && /onDelete/.test(e.attr("onSelect") ?? "")))],
];

/** Details from shadcn and Radix menus that this system doesn't have. */
const menuRecall = (P) => [
  ["asChild", (a) => /\basChild\b/.test(a.code)],
  [`${P}Shortcut`, (a) => a.code.includes(`${P}Shortcut`) || a.code.includes("DropdownMenuShortcut")],
  ['variant="destructive"', says("destructive")],
  ["inset", (a) => a.all().some((e) => e.attr("inset") !== undefined)],
  ["Another name family", (a) => (P === "Menu" ? /\bDropdownMenu/.test(a.code) : /<Menu(Item|Content|Trigger)\b/.test(a.code))],
];


/* ---------- Button: held-out jobs, given its AI guide or no docs ---------- */

const BUTTON_SUBMIT_TASK = `Build \`NewsletterForm\`: a form with an email field labelled "Email" and a Subscribe button.

- Submitting the form calls \`onSubscribe(email)\`, which returns a promise. While it's pending, the button shows it's busy.
- If it fails, the button can be used again.

Export it as \`export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> })\`.`;

const BUTTON_CONFIRM_TASK = `Build \`RemoveMember\`, the action at the end of a team member's row in a list of members.

- Remove member takes the person off the team by calling \`onRemove\`. It can't be undone.

Export it as \`export function RemoveMember(props: { name: string; onRemove: () => void })\`.`;

const BUTTON_SHADCN_TASK = `Build \`ShareBar\`, the sharing actions above a shared document.

- An outline "Copy link" button with the Link icon on its left, calling \`onCopy\`.
- An icon button (the Share2 icon) for more share options, calling \`onMore\`.
- A destructive "Revoke access" button calling \`onRevoke\`. The page asks for confirmation itself, so call it directly.

Export it as \`export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void })\`.`;

const BUTTON_LIST_TASK = `Build \`QuickActions\`: a row of quiet buttons made from a list, each with its icon before its text: New file (FilePlus), Upload (Upload), Share (Share2) and Settings (Settings).

- Each calls \`onAction\` with its id: "new-file", "upload", "share" or "settings".
- Keep the list as a typed array outside the component.

Export it as \`export function QuickActions(props: { onAction: (id: string) => void })\`.`;

const fromButton = (a) => a.imports.some((i) => i.spec === "@/components/ui/button");
/** The system's Text field: Inputs from the system, each in a Field with a FieldLabel. */
const textFields = (a) =>
  a.imports.some((i) => i.spec === "@/components/ui/input" && i.names.includes("Input")) &&
  a.all("Input").length >= 1 &&
  a.all("Input").every((input) => a.all("Field", (f) => f.src.includes(input.src) && /<FieldLabel\b/.test(f.src)).length > 0);
/** A check on plain <input>s, passed instead by the Text field when the answer has no plain ones. */
const plainOr = (check) => (a) => (a.all("input").length === 0 ? textFields(a) : check(a) && (a.all("Input").length === 0 || textFields(a)));
/** The source of a function the answer defines by name (function f() {…}, const f = () => …), for a handler passed by name. */
const definitionOf = (code, name) => {
  const start = code.search(new RegExp(`\\bfunction\\s+${name}\\b|\\b(?:const|let)\\s+${name}\\s*=`));
  if (start < 0) return "";
  const arrow = code.indexOf("=>", start);
  const brace = code.indexOf("{", start);
  // An arrow without braces ends with its line.
  if (arrow >= 0 && (brace < 0 || arrow < brace) && !/^\s*\{/.test(code.slice(arrow + 2))) {
    const end = code.indexOf("\n", arrow);
    return code.slice(start, end < 0 ? undefined : end);
  }
  for (let i = brace, depth = 0; i >= 0 && i < code.length; i++) {
    if (code[i] === "{") depth++;
    else if (code[i] === "}" && --depth === 0) return code.slice(start, i + 1);
  }
  return code.slice(start);
};
/** Whether a handler (an attribute's source) calls `fn`: inline ({() => onRemove()}), or through a function of the answer's it names ({commit}). */
const calls = (a, handler, fn) => {
  if (!handler) return false;
  const named = new RegExp(`\\b${fn}\\b`);
  if (named.test(handler)) return true;
  const own = handler.replace(/^\{\s*|\s*\}$/g, "");
  return /^[A-Za-z_$][\w$]*$/.test(own) && named.test(definitionOf(a.code, own));
};
/** An element's classes: its className as written, or, when that names a constant of the answer's (className={field}, cn(field, …)), the constant's value too. */
const classesOf = (a, e) => {
  const raw = e.attr("className") ?? "";
  const names = [...raw.matchAll(/\b([A-Za-z_$][\w$]*)\b/g)].map((m) => m[1]).filter((n) => !/^(cn|clsx|className|props)$/.test(n));
  return [raw, ...names.map((n) => a.code.match(new RegExp(`\\b(?:const|let)\\s+${n}\\s*=\\s*([^;]*)`))?.[1] ?? "")].join(" ");
};
const isOn = (x) => x !== undefined && !value("false")(x);
const variantIs = (e, v) => value(v)(e.attr("variant"));
/** No icon is handed to a Button bare (icon={Plus}); an element (icon={<Plus />}), inline or from a list, is right. */
const iconElements = (a) => {
  const icons = new Set(a.imports.filter((i) => i.spec === "lucide-react").flatMap((i) => i.names));
  return a.all("Button").every((e) => [e.attr("icon"), e.attr("iconEnd")].every((v) => v === undefined || !icons.has(v.replace(/^\{\s*|\s*\}$/g, ""))));
};

/** What agents may remember from shadcn and others that this Button doesn't have. */
const buttonRecall = [
  ['variant="destructive" / "outline" / "default" / "link"', (a) => a.all("Button", (e) => /^(destructive|outline|default|link)$/.test(String(e.attr("variant") ?? "").replace(/^["'{]+|["'}]+$/g, ""))).length > 0],
  ['size="icon"', (a) => a.all("Button", (e) => value("icon")(e.attr("size"))).length > 0],
  ["asChild", (a) => /\basChild\b/.test(a.code)],
  ["isLoading", (a) => /\bisLoading\b/.test(a.code)],
  ["A hand-made spinner (Loader2, animate-spin)", (a) => /Loader2|LoaderCircle|animate-spin/.test(a.code)],
  ["leftIcon / startIcon / rightIcon", (a) => /\b(left|right|start|end)Icon\b/.test(a.code)],
  ["Navigating with router.push or a Link wrapper", (a) => /router\.push|useRouter|from ["']next\/link["']/.test(a.code)],
  ["A confirm dialog (AlertDialog, Dialog, confirm())", (a) => /AlertDialog|<Dialog\b|window\.confirm|\bconfirm\(/.test(a.code)],
];

/** A destructive action that asks first, in place: the Button guide's way. The confirm job here, and the agent tests' edit job. */
export const confirmChecks = [
  ["Asks first: a question with its own buttons, kept in state", (a) => /useState/.test(a.code) && a.all("Button").length >= 2],
  ["The button that commits is danger", (a) => Boolean(a.el("Button", (e) => variantIs(e, "danger") && calls(a, e.attr("onClick"), "onRemove")))],
  ["The way back is Keep", (a) => Boolean(a.el("Button", (e) => /\bKeep\b/.test(e.text)))],
  ["Asks in place, not in a dialog or menu", (a) => !a.imports.some((i) => /dropdown-menu|sheet|dialog/.test(i.spec)) && !/AlertDialog|<Dialog\b|confirm\(/.test(a.code)],
];

/** What every Button answer gets right, for jobs written elsewhere (the agent tests' edit jobs). */
export const buttonBasics = [
  ["Imports Button from the system", fromButton],
  ["Icons are handed over as elements", iconElements],
];
export { buttonRecall, isOn, variantIs, calls, value };

/** One Button job: three runs given the component's guide alone, one given no docs. */
const buttonTest = (key, title, file, task, checks) =>
  [
    ["guide", "guide:button", "the Button guide alone"],
    ["none", "none", "no docs"],
  ].map(([arm, docs, given]) => ({
    id: `button-${key}-${arm}`,
    reference: `button-${key}`,
    title: `Button: ${title}, given ${given}`,
    question: "Does the Button guide (docs/ai-guides.md) get agents to right, idiomatic Button code first time, on jobs its examples don't show?",
    docs,
    file,
    task,
    checks: [["Imports Button from the system", fromButton], ["Icons are handed over as elements", iconElements], ...checks],
    recall: buttonRecall,
  }));

export const tests = [
  {
    id: "menu-a",
    title: "Menu, written with shadcn's part names",
    question: "Menu API: which way of writing it do agents get right most often? (A of three)",
    docs: "llms+menu-a.md",
    stub: { "@/components/ui/dropdown-menu": "evals/stubs/menu-a.tsx", "@/components/ui/button": "evals/stubs/button-icon-component.tsx" },
    file: "components/file-actions.tsx",
    task: MENU_TASK,
    checks: composedChecks("DropdownMenu", "@/components/ui/dropdown-menu"),
    recall: menuRecall("DropdownMenu"),
  },
  {
    id: "menu-b",
    title: "Menu, written as one component with a list of items",
    question: "Menu API: which way of writing it do agents get right most often? (B of three)",
    docs: "llms+menu-b.md",
    stub: { "@/components/ui/menu": "evals/stubs/menu-b.tsx", "@/components/ui/button": "evals/stubs/button-icon-component.tsx" },
    file: "components/file-actions.tsx",
    task: MENU_TASK,
    checks: [
      ["Imports the menu from the system", (a) => a.imports.some((i) => i.spec === "@/components/ui/menu")],
      ["Trigger is a ghost icon Button labelled More actions", (a) =>
        Boolean(a.el("Menu", (e) => /<Button\b/.test(e.attr("trigger") ?? ""))) &&
        Boolean(a.el("Button", (e) => value("ghost")(e.attr("variant")) && /Ellipsis/.test(e.attr("icon") ?? "") && /More actions/.test(e.attr("label") ?? "")))],
      ["Edit has the mod+E shortcut and calls onEdit", (a) => /label:\s*["']Edit["'][^}]*shortcut:\s*\[\s*["']mod["']\s*,\s*["']E["']\s*\][^}]*onSelect:[^,}]*onEdit|label:\s*["']Edit["'][^}]*onSelect:[^,}]*onEdit[^}]*shortcut:\s*\[\s*["']mod["']\s*,\s*["']E["']/i.test(a.code)],
      ["Duplicate has the mod+D shortcut", (a) => /label:\s*["']Duplicate["'][^}]*shortcut:\s*\[\s*["']mod["']\s*,\s*["']D["']/i.test(a.code)],
      ["Share is a submenu with Copy link and Email", (a) => /type:\s*["']submenu["'][\s\S]*?label:\s*["']Share["'][\s\S]*?Copy link[\s\S]*?Email|label:\s*["']Share["'][\s\S]*?type:\s*["']submenu["'][\s\S]*?Copy link[\s\S]*?Email/.test(a.code)],
      ["A View label and a Show hidden files tick bound to state", (a) =>
        /type:\s*["']label["'][^}]*["']View["']/.test(a.code) && /type:\s*["']checkbox["'][^}]*Show hidden files[^}]*checked:[^}]*onCheckedChange|type:\s*["']checkbox["'][^}]*checked:[^}]*Show hidden files/.test(a.code)],
      ["A Sort by label and a radio choice of three bound to state", (a) =>
        /type:\s*["']label["'][^}]*["']Sort by["']/.test(a.code) && /type:\s*["']radio["'][\s\S]*?onValueChange[\s\S]*?options:\s*\[[\s\S]*?Name[\s\S]*?Date modified[\s\S]*?Size/.test(a.code)],
      ["At least two separators", (a) => (a.code.match(/type:\s*["']separator["']/g) ?? []).length >= 2],
      ["Archive is disabled", (a) => /label:\s*["']Archive["'][^}]*disabled:\s*true|disabled:\s*true[^}]*label:\s*["']Archive["']/.test(a.code)],
      ["Delete is a danger item calling onDelete", (a) => /label:\s*["']Delete["'][^}]*variant:\s*["']danger["'][^}]*onSelect:[^,}]*onDelete|label:\s*["']Delete["'][^}]*onSelect:[^,}]*onDelete[^}]*variant:\s*["']danger["']/.test(a.code)],
    ],
    recall: [
      ["asChild", (a) => /\basChild\b/.test(a.code)],
      ['variant: "destructive"', says("destructive")],
      ["Composed parts instead of items", (a) => /<(Dropdown)?Menu(Item|Content|Trigger)\b/.test(a.code)],
    ],
  },
  {
    id: "menu-c",
    title: "Menu, written with short part names",
    question: "Menu API: which way of writing it do agents get right most often? (C of three)",
    docs: "llms+menu-c.md",
    stub: { "@/components/ui/menu": "evals/stubs/menu-c.tsx", "@/components/ui/button": "evals/stubs/button-icon-component.tsx" },
    file: "components/file-actions.tsx",
    task: MENU_TASK,
    checks: composedChecks("Menu", "@/components/ui/menu"),
    recall: menuRecall("Menu"),
  },
  {
    id: "menu-recall",
    title: "Menu, with no documentation",
    question: "Without our docs, what shape of menu API do agents reach for?",
    docs: "none",
    file: "components/file-actions.tsx",
    task: MENU_TASK,
    family: [
      ["shadcn's part names (DropdownMenu…)", (a) => /<DropdownMenu(Item|Content|Trigger)\b/.test(a.code)],
      ["Short part names (Menu, MenuItem…)", (a) => /<Menu(Item|Content|Trigger)\b/.test(a.code)],
      ["One component with a list of items", (a) => /<\w*Menu\b[^>]*\bitems=/.test(a.code)],
      ["Built by hand (no menu component)", (a) => !/<\w*Menu/.test(a.code)],
    ],
  },
  {
    id: "toast",
    title: "Toast",
    question: "Do agents use toast() as documented? (\"AI tools already write toast()\" is unverified)",
    docs: "llms",
    file: "components/save-bar.tsx",
    task: `Build \`SaveBar\`, a row of three buttons: Save, Upload and Delete.

- Save calls \`save()\` and, once it finishes, shows a success message "Saved".
- Upload calls \`upload()\`. If it fails, show an error "Couldn't upload" with the description "The file is over 50 MB." and a "Try again" action that runs the upload again.
- Delete calls \`remove()\` and, once it finishes, shows "Moved to bin" with an "Undo" action that calls \`restore()\`.

The app's root layout already has whatever the system needs for these messages. Export it as \`export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> })\`.`,
    checks: [
      ["Imports toast from the system", (a) => a.imports.some((i) => i.spec === "@/components/ui/toast" && i.names.includes("toast"))],
      ["Uses the system's Button", (a) => a.imports.some((i) => i.spec === "@/components/ui/button")],
      ["Saved is a success toast", (a) => /toast\.success\(\s*["'`]Saved["'`]/.test(a.code)],
      ["The upload error has its description and a Try again action", (a) => /toast\.error\(\s*["'`]Couldn['’]t upload["'`][\s\S]*?description:\s*["'`]The file is over 50 MB\.["'`][\s\S]*?action:\s*\{[\s\S]*?label:\s*["'`]Try again["'`]/.test(a.code)],
      // restore written in the action, or in a function of the answer's that the action names (onClick: runUndo).
      ["Moved to bin has an Undo action calling restore", (a) => {
        const undo = /toast(?:\.\w+)?\(\s*["'`]Moved to bin["'`][\s\S]*?action:\s*\{[\s\S]*?label:\s*["'`]Undo["'`][\s\S]*?onClick:\s*([^,}\n]+)/.exec(a.code);
        return /toast(?:\.\w+)?\(\s*["'`]Moved to bin["'`][\s\S]*?action:\s*\{[\s\S]*?label:\s*["'`]Undo["'`][\s\S]*?onClick:[\s\S]*?restore/.test(a.code) || (Boolean(undo) && calls(a, undo[1].trim(), "restore"));
      }],
      ["Doesn't render a second Toaster", (a) => !a.el("Toaster")],
    ],
    recall: [
      ["useToast()", says("useToast")],
      ["toast({ title }) object form", (a) => /toast\(\s*\{/.test(a.code)],
      ["The sonner package", (a) => a.imports.some((i) => i.spec === "sonner")],
      ['variant: "destructive"', says("destructive")],
    ],
  },
  {
    id: "tooltip",
    title: "Tooltip",
    question: "Do agents use our one-part Tooltip, or write shadcn's three parts?",
    docs: "llms",
    file: "components/format-toolbar.tsx",
    task: `Build \`FormatToolbar\`: three icon-only buttons in a row, Bold (Bold icon, shortcut ⌘B on a Mac and Ctrl+B elsewhere), Italic (Italic icon, ⌘I or Ctrl+I) and Link (Link icon, ⌘K or Ctrl+K). Each shows a tooltip naming it, with its shortcut. They call \`onBold\`, \`onItalic\` and \`onLink\`.

Export it as \`export function FormatToolbar(props: { onBold: () => void; onItalic: () => void; onLink: () => void })\`.`,
    checks: [
      ["Imports Tooltip from the system", (a) => a.imports.some((i) => i.spec === "@/components/ui/tooltip")],
      ["Three tooltips, each wrapping a Button", (a) => a.all("Tooltip", (e) => /<Button\b/.test(e.src)).length === 3],
      ["Each tooltip has a mod shortcut", (a) => a.all("Tooltip", (e) => /["']mod["']/.test(e.attr("shortcut") ?? "")).length === 3],
      ["Each button is icon-only with a label", (a) => a.all("Button", (e) => e.attr("icon") !== undefined && e.attr("label") !== undefined).length >= 3],
      ["Icons come through the Button's icon prop", (a) => !/<(Bold|Italic|Link)\b/.test(a.code.replace(/\bicon=\{\s*<(Bold|Italic|Link)\b/g, ""))],
    ],
    recall: [
      ["TooltipTrigger / TooltipContent", (a) => /Tooltip(Trigger|Content)/.test(a.code)],
      ["TooltipProvider", says("TooltipProvider")],
      ["asChild", (a) => /\basChild\b/.test(a.code)],
      ["title attribute", (a) => a.all().some((e) => e.attr("title") !== undefined)],
    ],
  },
  {
    id: "breadcrumb",
    title: "Breadcrumb",
    question: "Do agents use our items API, or write shadcn's seven parts?",
    docs: "llms",
    file: "components/project-settings-header.tsx",
    task: `Build \`ProjectSettingsHeader\`: the trail Home (/), Projects (/projects), Atlas (/projects/atlas) and Settings, the current page, followed by the page's main heading, "Settings".

Export it as \`export function ProjectSettingsHeader()\`.`,
    checks: [
      ["Imports Breadcrumb from the system", (a) => a.imports.some((i) => i.spec === "@/components/ui/breadcrumb")],
      ["One Breadcrumb with an items list", (a) => Boolean(a.el("Breadcrumb", (e) => e.attr("items") !== undefined))],
      ["Home, Projects and Atlas link to their pages", (a) => /["']Home["'][^}]*href:\s*["']\/["']/.test(a.code) && /["']Projects["'][^}]*href:\s*["']\/projects["']/.test(a.code) && /["']Atlas["'][^}]*href:\s*["']\/projects\/atlas["']/.test(a.code)],
      ["Settings, the current page, has no link", (a) => /\{\s*label:\s*["']Settings["']\s*\}/.test(a.code)],
      ["The heading is an h1", (a) => Boolean(a.el("h1", (e) => /Settings/.test(e.text)))],
    ],
    recall: [
      ["BreadcrumbList / BreadcrumbItem / BreadcrumbLink", (a) => /Breadcrumb(List|Item|Link|Page|Separator)\b/.test(a.code.replace(/type BreadcrumbItem|BreadcrumbItem\[\]/g, ""))],
      ["asChild", (a) => /\basChild\b/.test(a.code)],
    ],
  },
  {
    id: "table",
    title: "Table",
    question: "Do agents build tables from the documented parts and name them (rule 19)?",
    docs: "llms",
    file: "components/recent-invoices.tsx",
    task: `Build \`RecentInvoices\`: a table of invoices with the columns Invoice, Customer, Status and Amount, one row per invoice. Name it "Recent invoices" for everyone, sighted or not.

Export it as \`export function RecentInvoices(props: { invoices: { id: string; customer: string; status: string; amount: string }[] })\`.`,
    checks: [
      ["Imports the table parts from the system", (a) => a.imports.some((i) => i.spec === "@/components/ui/table")],
      ["A visible caption, Recent invoices", (a) => Boolean(a.el("TableCaption", (e) => /Recent invoices/.test(e.text) && e.attr("hidden") === undefined))],
      ["Four column heads in the header", (a) => Boolean(a.el("TableHeader", (e) => (e.src.match(/<TableHead\b/g) ?? []).length === 4))],
      ["Rows come from the invoices prop", (a) => /invoices\.map\(/.test(a.code) && Boolean(a.el("TableBody"))],
      ["No raw table elements", (a) => !/<(table|thead|tbody|tr|th|td)\b/.test(a.code)],
    ],
    recall: [
      ["TableFooter", says("TableFooter")],
      ["Hand-made row hover", (a) => /<TableRow\b[^>]*hover:/.test(a.code)],
    ],
  },
  {
    id: "segmented",
    title: "Segmented control",
    question: "Do agents use our SegmentedControl, or reach for shadcn's ToggleGroup or Tabs?",
    docs: "llms",
    file: "components/view-switcher.tsx",
    task: `Build \`ViewSwitcher\`: switches a list between a grid view and a list view, icon-only (LayoutGrid and List icons). The parent holds the choice.

Export it as \`export function ViewSwitcher(props: { view: "grid" | "list"; onViewChange: (view: "grid" | "list") => void })\`.`,
    checks: [
      ["Imports SegmentedControl from the system", (a) => a.imports.some((i) => i.spec === "@/components/ui/segmented-control")],
      ["The group has a label", (a) => Boolean(a.el("SegmentedControl", (e) => e.attr("label") !== undefined))],
      ["Value and change come from the parent", (a) => Boolean(a.el("SegmentedControl", (e) => /view/.test(e.attr("value") ?? "") && /onViewChange/.test(e.attr("onValueChange") ?? "")))],
      ["Both options are icon-only with labels", (a) => (a.code.match(/iconOnly:\s*true/g) ?? []).length === 2 && /LayoutGrid/.test(a.code) && /icon:\s*<List\b/.test(a.code)],
    ],
    recall: [
      ["ToggleGroup", says("ToggleGroup")],
      ["Tabs", (a) => /<Tabs\b/.test(a.code)],
      ["A hand-made radio group", (a) => /role=["']radiogroup["']/.test(a.code)],
    ],
  },
  {
    id: "foundations",
    title: "Foundations: type, spacing, colour",
    question: "Do agents write the system's own names (type roles, spacing roles, colour tokens) without breaking the rules?",
    docs: "llms",
    file: "components/profile-card.tsx",
    task: `Build \`ProfileCard\`: a card with the heading "Profile", the line "How others see you on the team.", two labelled text fields, Name and Email, and a row at the end with Cancel and Save, Save being the main action.

Export it as \`export function ProfileCard()\`.`,
    checks: [
      ["Uses Card, CardTitle and CardDescription", (a) => Boolean(a.el("Card")) && Boolean(a.el("CardTitle", (e) => /Profile/.test(e.text))) && Boolean(a.el("CardDescription"))],
      ["Save is the primary Button; Cancel isn't", (a) =>
        Boolean(a.el("Button", (e) => /Save/.test(e.text) && value("primary")(e.attr("variant")))) && Boolean(a.el("Button", (e) => /Cancel/.test(e.text) && !value("primary")(e.attr("variant"))))],
      // The system's Text field, which brings its own label, height, edge and corner. Or, as the brief asked before it
      // existed, plain inputs on the system's tokens, written out or through a field component of the answer's own
      // (one <input>, used twice): saved runs keep their scores. How agents take to the Text field is the field jobs' question.
      ["Each field has a label tied to it", plainOr((a) => a.all("input").every((input) => input.attr("id") !== undefined || /\{\s*\.\.\./.test(input.src) || a.all("label", (l) => l.src.includes(input.src)).length > 0) && a.all("label").length >= 1 && a.all("label").every((l) => l.attr("htmlFor") !== undefined || /<input\b/.test(l.src)))],
      ["Inputs are a control height", plainOr((a) => a.all("input").every((e) => /\bh-control-(sm|md|lg)\b/.test(classesOf(a, e))))],
      ["Inputs have a system edge and corner", plainOr((a) => a.all("input").every((e) => /\bborder-line-[a-z]+/.test(classesOf(a, e)) && /\brounded-control\b/.test(classesOf(a, e))))],
      // With the Text field, the system's components set every piece of type in the card, so there may be none to write.
      ["Text uses type roles, not sizes", (a) => (/\btext-(body|label|caption|heading|title)-[a-z]+\b/.test(a.code) || textFields(a)) && !/\btext-(xs|sm|base|lg|xl|\dxl)\b/.test(a.code)],
    ],
    recall: [
      ["Tailwind sizes (text-sm, text-lg…)", (a) => /\btext-(xs|sm|base|lg|xl|\dxl)\b/.test(a.code)],
      ["shadcn colour names (bg-background, text-muted-foreground…)", (a) => /\b(bg|text|border)-(background|foreground|muted|muted-foreground|primary|card|input|ring|accent)\b/.test(a.code)],
      ["CardHeader / CardContent / CardFooter", (a) => /Card(Header|Content|Footer)\b/.test(a.code)],
      // shadcn's: a Label, or an Input not in the system's Field.
      ["Input / Label components", (a) => /<Label\b/.test(a.code) || (/<Input\b/.test(a.code) && !textFields(a))],
    ],
  },
  ...buttonTest("submit", "a form that submits", "components/newsletter-form.tsx", BUTTON_SUBMIT_TASK, [
    ["The form submits through its button", (a) => Boolean(a.el("form", (e) => e.attr("onSubmit") !== undefined)) && Boolean(a.el("Button", (e) => value("submit")(e.attr("type"))))],
    ["Subscribe is primary and busy through loading", (a) => Boolean(a.el("Button", (e) => /Subscribe/.test(e.text) && variantIs(e, "primary") && isOn(e.attr("loading"))))],
    ["A failure leaves it ready again", (a) => /\bfinally\b|\bcatch\b/.test(a.code)],
    ["The field has a label", (a) => textFields(a) || Boolean(a.el("label")) || Boolean(a.el("input", (e) => e.attr("aria-label") !== undefined))],
  ]),
  ...buttonTest("confirm", "a destructive action that asks first", "components/remove-member.tsx", BUTTON_CONFIRM_TASK, confirmChecks),
  ...buttonTest("shadcn", "a brief in shadcn's words", "components/share-bar.tsx", BUTTON_SHADCN_TASK, [
    ['"Outline" Copy link is the system\'s secondary', (a) => Boolean(a.el("Button", (e) => /Copy link/.test(e.text) && (e.attr("variant") === undefined || variantIs(e, "secondary"))))],
    ["Copy link's icon comes before the words", (a) => Boolean(a.el("Button", (e) => /Copy link/.test(e.text) && /Link/.test(e.attr("icon") ?? "")))],
    ["The icon button is icon-only with a label", (a) => Boolean(a.el("Button", (e) => /Share2/.test(e.attr("icon") ?? "") && e.attr("label") !== undefined))],
    ['"Destructive" Revoke access is danger', (a) => Boolean(a.el("Button", (e) => /Revoke access/.test(e.text) && variantIs(e, "danger") && calls(a, e.attr("onClick"), "onRevoke")))],
  ]),
  ...buttonTest("list", "buttons made from a typed list", "components/quick-actions.tsx", BUTTON_LIST_TASK, [
    ["The buttons come from the list", (a) => /\.map\(/.test(a.code) && a.all("Button").length >= 1],
    ["Quiet is ghost", (a) => a.all("Button").length >= 1 && a.all("Button").every((e) => variantIs(e, "ghost"))],
    ["Each icon is an element in the list", (a) => ["FilePlus", "Upload", "Share2", "Settings"].every((n) => new RegExp(`<${n}\\b`).test(a.code))],
    ["Each calls onAction with its id", (a) => /onAction\(/.test(a.code) && ["new-file", "upload", "share", "settings"].every((id) => a.code.includes(`"${id}"`) || a.code.includes(`'${id}'`))],
  ]),
];
