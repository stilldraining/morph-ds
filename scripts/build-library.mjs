// Builds the library: one page that shows the whole system, generated from the code so
// it can never drift from what ships. It reads the tokens and utilities from
// app/globals.css, the motion roles from lib/motion.ts, the rules from public/llms.txt,
// the icons from lucide-react, and the results of the checks.
//
//   npm run library:build   writes public/library.html (served at /library.html by `next dev`)
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import ts from "typescript";

import { installCommands } from "../lib/install.ts";
import { readTokens, root } from "./lib/css.mjs";

const base = fileURLToPath(root);
const read = (p) => readFileSync(join(base, p), "utf8");
const run = (args) => {
  try {
    return { ok: true, out: execFileSync("node", args, { cwd: base, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }) };
  } catch (e) {
    return { ok: false, out: `${e.stdout ?? ""}${e.stderr ?? ""}` };
  }
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const code = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

/* ---------- Tokens, as real CSS ---------- */
const tokens = readTokens();
const declBlock = (decls) => Object.entries(decls).map(([k, v]) => `  ${k}: ${v};`).join("\n");
const cssParts = [];
cssParts.push(`:root {\n${declBlock(tokens.root)}\n${Object.entries(tokens.themeVars).map(([k, v]) => `  --${k}: ${v};`).join("\n")}\n}`);
for (const [sel, decls] of Object.entries(tokens.attributeBlocks)) cssParts.push(`${sel} {\n${declBlock(decls)}\n}`);
for (const [query, blocks] of Object.entries(tokens.mediaBlocks)) {
  cssParts.push(`${query} {\n${Object.entries(blocks).map(([sel, d]) => `${sel} {\n${declBlock(d)}\n}`).join("\n")}\n}`);
}
// The system's own utilities (text roles, icon, transition-state, focus-ring...) become classes.
for (const [key, body] of Object.entries(tokens.utilities)) {
  const name = key.replace(/^@utility /, "");
  const sel = `.${name}`;
  const own = {}, nested = {};
  for (const [k, v] of Object.entries(body)) (typeof v === "object" ? nested : own)[k] = v;
  cssParts.push(`${sel} {\n${declBlock(own)}\n}`);
  for (const [n, d] of Object.entries(nested)) cssParts.push(`${n.replaceAll("&", sel)} {\n${declBlock(d)}\n}`);
}
const tokenCss = cssParts.join("\n");

/** Resolves a custom property to its final value, following var() chains. */
const vars = { ...tokens.root, ...Object.fromEntries(Object.entries(tokens.themeVars).map(([k, v]) => [`--${k}`, v])) };
const resolve = (value, depth = 0) =>
  depth > 10 ? value : value.replace(/var\((--[\w-]+)(?:,[^)]*)?\)/g, (m, name) => (vars[name] ? resolve(vars[name], depth + 1) : m));
const px = (v) => {
  const r = resolve(v).trim();
  const m = /^(-?[\d.]+)(rem|px)$/.exec(r);
  return m ? +(m[2] === "rem" ? +m[1] * 16 : +m[1]).toFixed(2) : r;
};

/* ---------- Type roles and primitives ---------- */
const roles = Object.entries(tokens.utilities)
  .filter(([k]) => /^@utility text-/.test(k))
  .map(([k, d]) => ({
    name: k.replace("@utility ", ""),
    size: px(d["font-size"]),
    leading: px(d["line-height"]),
    weight: resolve(d["font-weight"]),
    family: d["font-family"].replace(/var\(--family-(\w+)\)/, "$1"),
    tracking: d["letter-spacing"] ?? "",
  }));
const sizes = Object.keys(tokens.root)
  .map((k) => /^--size-(\d+)$/.exec(k)?.[1])
  .filter(Boolean)
  .map((n) => ({ n: +n, leading: px(`var(--leading-${n})`) }));
const smallScreenDisplay = Object.values(tokens.mediaBlocks["@media (width < 40rem)"] ?? {})[0] ?? {};

/* ---------- Layout ---------- */
const spaceRoles = ["related", "group", "section", "gutter"].map((r) => {
  const steps = [["Phone", px(`var(--space-${r})`)]];
  for (const [q, label] of [["@media (width >= 40rem)", "From 640"], ["@media (width >= 64rem)", "From 1024"]]) {
    const v = tokens.mediaBlocks[q]?.[":root"]?.[`--space-${r}`];
    steps.push([label, v ? px(v) : steps[steps.length - 1][1]]);
  }
  return { r, steps };
});
const controls = ["xs", "sm", "md", "lg"].map((s) => ({ s, h: px(`var(--control-${s})`) }));
const containers = Object.entries(tokens.themeVars).filter(([k]) => k.startsWith("container-")).map(([k, v]) => ({ name: k.replace("container-", ""), v: px(v) }));
const regionsH = ["header", "tabbar"].map((n) => ({ name: n, v: px(tokens.themeVars[`spacing-${n}`]) }));
const radii = Object.entries(tokens.themeVars).filter(([k]) => k.startsWith("radius-")).map(([k, v]) => ({ name: k.replace("radius-", ""), v: px(v) }));
const layers = Object.entries(tokens.root).filter(([k]) => k.startsWith("--layer-")).map(([k, v]) => ({ name: k.replace("--layer-", ""), v }));
const iconSizes = ["xs", "sm", "md", "lg", "xl", "2xl"].map((s) => ({ s, v: px(`var(--icon-${s})`) }));

/* ---------- Colour ---------- */
const ramps = {};
for (const [k, v] of Object.entries(tokens.root)) {
  const m = /^--(neutral|violet|green|yellow|red)-(\d+)$/.exec(k);
  if (m) (ramps[m[1]] ??= []).push([+m[2], v]);
}
for (const r of Object.values(ramps)) r.sort((a, b) => a[0] - b[0]);

/* ---------- Motion roles, from lib/motion.ts itself ---------- */
async function loadMotion() {
  const dir = mkdtempSync(join(tmpdir(), "ds-library-"));
  const transpile = (src) => ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  writeFileSync(join(dir, "motion-tokens.mjs"), transpile(read("lib/motion-tokens.ts")));
  writeFileSync(join(dir, "motion.mjs"), transpile(read("lib/motion.ts")).replace(/from ["']\.\/motion-tokens["']/, `from "./motion-tokens.mjs"`));
  const m = await import(pathToFileURL(join(dir, "motion.mjs")).href);
  return {
    duration: m.duration,
    ease: m.ease,
    staggerStep: m.staggerStep,
    timing: m.timing,
    roles: {
      press: m.motionRole.press,
      reveal: m.motionRole.reveal("bottom"),
      overlay: m.motionRole.overlay,
      scrim: m.motionRole.scrim,
      sheet: m.motionRole.sheet("right"),
      layout: m.motionRole.layout,
      fade: m.motionRole.fade,
      notify: m.motionRole.notify("right"),
    },
  };
}
const motion = await loadMotion();

/* ---------- Components, rendered from their real source ---------- */
// The component files are compiled into node_modules/.cache, so their imports of react,
// motion and lucide resolve to the project's own copies, then rendered to HTML on the server.
const cacheDir = join(base, "node_modules", ".cache", "ds-library");
async function loadComponents() {
  rmSync(cacheDir, { recursive: true, force: true });
  const sources = ["lib/cn.ts", "lib/motion-tokens.ts", "lib/motion.ts", "lib/anchor.ts", "lib/overlays.ts", "lib/highlight.ts", "lib/package-manager.ts", ...readdirSync(join(base, "components/ui")).filter((f) => /\.tsx?$/.test(f)).map((f) => `components/ui/${f}`)];
  for (const rel of sources) {
    const out = join(cacheDir, rel.replace(/\.tsx?$/, ".mjs"));
    mkdirSync(dirname(out), { recursive: true });
    const js = ts
      .transpileModule(read(rel), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX } })
      .outputText.replace(/from\s+["']@\/(lib|components\/ui)\/([\w-]+)["']/g, (m, dir, name) => `from "${pathToFileURL(join(cacheDir, dir, `${name}.mjs`)).href}"`)
      .replace(/from\s+["']\.\/([\w-]+)["']/g, (m, name) => `from "./${name}.mjs"`);
    writeFileSync(out, js);
  }
  const React = (await import("react")).default;
  const server = await import("react-dom/server");
  const { Button } = await import(pathToFileURL(join(cacheDir, "components/ui/button.mjs")).href);
  const { ButtonGroup } = await import(pathToFileURL(join(cacheDir, "components/ui/button-group.mjs")).href);
  const { Kbd } = await import(pathToFileURL(join(cacheDir, "components/ui/kbd.mjs")).href);
  const card = await import(pathToFileURL(join(cacheDir, "components/ui/card.mjs")).href);
  const { Breadcrumb } = await import(pathToFileURL(join(cacheDir, "components/ui/breadcrumb.mjs")).href);
  const table = await import(pathToFileURL(join(cacheDir, "components/ui/table.mjs")).href);
  const { SegmentedControl } = await import(pathToFileURL(join(cacheDir, "components/ui/segmented-control.mjs")).href);
  const { TooltipPreview } = await import(pathToFileURL(join(cacheDir, "components/ui/tooltip.mjs")).href);
  const { ToastPreview } = await import(pathToFileURL(join(cacheDir, "components/ui/toast.mjs")).href);
  const menuParts = await import(pathToFileURL(join(cacheDir, "components/ui/dropdown-menu.mjs")).href);
  const sheetParts = await import(pathToFileURL(join(cacheDir, "components/ui/sheet.mjs")).href);
  const codeParts = {
    ...(await import(pathToFileURL(join(cacheDir, "lib/highlight.mjs")).href)),
    ...(await import(pathToFileURL(join(cacheDir, "components/ui/code-block-frame.mjs")).href)),
    ...(await import(pathToFileURL(join(cacheDir, "components/ui/install-command-frame.mjs")).href)),
    ...(await import(pathToFileURL(join(cacheDir, "components/ui/command-line.mjs")).href)),
    ...(await import(pathToFileURL(join(cacheDir, "components/ui/code.mjs")).href)),
  };
  const sidebarParts = await import(pathToFileURL(join(cacheDir, "components/ui/sidebar.mjs")).href);
  const fieldParts = { ...(await import(pathToFileURL(join(cacheDir, "components/ui/field.mjs")).href)), ...(await import(pathToFileURL(join(cacheDir, "components/ui/input.mjs")).href)) };
  const stepsParts = await import(pathToFileURL(join(cacheDir, "components/ui/steps.mjs")).href);
  const lucide = await import("lucide-react");
  return { h: React.createElement, Fragment: React.Fragment, render: server.renderToStaticMarkup, Button, ButtonGroup, Kbd, card, Breadcrumb, table, SegmentedControl, TooltipPreview, ToastPreview, menuParts, sheetParts, codeParts, sidebarParts, fieldParts, stepsParts, lucide };
}
const { h, Fragment, render, Button, ButtonGroup, Kbd, card, Breadcrumb, table, SegmentedControl, TooltipPreview, ToastPreview, menuParts, sheetParts, codeParts, sidebarParts, fieldParts, stepsParts, lucide } = await loadComponents();

// The CSS the components actually ship with: the production build's stylesheet.
const staticDir = join(base, ".next", "static");
let builtCss = "";
try {
  builtCss = readdirSync(staticDir, { recursive: true }).filter((f) => f.endsWith(".css")).map((f) => readFileSync(join(staticDir, f), "utf8")).join("\n");
} catch {}
if (!builtCss.includes(".bg-lift")) throw new Error("The production build is missing or stale. Run `npm run library:build`, which builds first.");
// Held-still states: a copy of every hover, press, focus and open rule that a data-force attribute switches on.
const forcedCss = [...builtCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .filter(([, sel]) => !sel.trim().startsWith("@") && /:(hover|active|focus-visible|focus|popover-open)(?![-\w])/.test(sel))
  .map(([, sel, body]) => `${sel.trim().replace(/:hover/g, '[data-force~="hover"]').replace(/:active/g, '[data-force~="active"]').replace(/:focus-visible/g, '[data-force~="focus"]').replace(/:popover-open/g, '[data-force~="open"]').replace(/:focus(?![-\w])/g, '[data-force~="focus"]')}{${body}}`)
  .join("\n");

const btn = (props, text) => render(h(Button, props, text));
const buttonVariants = [["primary", "Save"], ["secondary", "Cancel"], ["ghost", "Skip"], ["danger", "Delete"]];
const buttonStates = [
  ["Rest", {}],
  ["Hover", { "data-force": "hover" }],
  ["Pressed", { "data-force": "active" }],
  ["Focus", { "data-force": "focus" }],
  ["Selected", { pressed: true }],
  ["Loading", { loading: true }],
  ["Disabled", { disabled: true }],
];
const buttonGrid = buttonVariants
  .map(([variant, text]) => `<tr><th scope="row" class="meta">${variant}</th>${buttonStates.map(([name, extra]) =>
    name === "Selected" && !["secondary", "ghost"].includes(variant) ? `<td><span class="meta">n/a</span></td>` : `<td>${btn({ variant, ...extra }, text)}</td>`).join("")}</tr>`)
  .join("");
const buttonSizes = ["xs", "sm", "md", "lg"]
  .map((size) => `<tr><th scope="row" class="meta">${size}</th><td>${btn({ size, icon: h(lucide.Plus) }, "New")}</td><td>${btn({ size, icon: h(lucide.Settings), label: "Settings" })}</td><td class="meta">${px(`var(--control-${size})`)}</td></tr>`)
  .join("");
// Button group: a split button on each filled variant, and a few related actions.
const group = (label, ...parts) => render(h(ButtonGroup, { label }, ...parts));
const buttonGroups = [
  group("Hand this to an AI", h(Button, { size: "sm", icon: h(lucide.Sparkles) }, "Copy prompt"), h(Button, { size: "sm", icon: h(lucide.ChevronDown), label: "More ways", "aria-haspopup": "menu" })),
  group("Merge", h(Button, { size: "sm", variant: "primary", icon: h(lucide.GitMerge) }, "Merge"), h(Button, { size: "sm", variant: "primary", icon: h(lucide.ChevronDown), label: "Other ways to merge", "aria-haspopup": "menu" })),
  group("Message", h(Button, { size: "sm" }, "Archive"), h(Button, { size: "sm" }, "Snooze"), h(Button, { size: "sm" }, "Report")),
].join("");
const buttonIcons = [
  btn({ variant: "primary", icon: h(lucide.Plus) }, "New project"),
  btn({ icon: h(lucide.Download) }, "Export"),
  btn({ variant: "ghost", iconEnd: h(lucide.ArrowRight), directional: true }, "Continue"),
  btn({ iconEnd: h(lucide.ChevronDown) }, "Sort"),
  btn({ variant: "ghost", icon: h(lucide.Ellipsis), label: "More actions" }),
].join("");
const surfaceSteps = ["surface-recess", ...[0, 1, 2, 3, 4].map((n) => `surface-${n}`)];
const buttonSurfaces = surfaceSteps
  .map((token) => `<div style="background:var(--${token})"><span class="meta">${token}</span>${btn({ variant: "primary", size: "sm" }, "Save")}${btn({ size: "sm" }, "Cancel")}${btn({ variant: "ghost", size: "sm" }, "Skip")}</div>`)
  .join("");

// Kbd: keys and shortcuts, on each computer, in place and on every surface.
const kbd = (props, text) => render(h(Kbd, props, text));
const kbdShortcuts = [["mod", "K"], ["mod", "shift", "P"], ["alt", "enter"], ["ctrl", "tab"], ["up"], ["esc"]];
const kbdPlatforms = kbdShortcuts
  .map((keys) => `<tr><th scope="row" class="meta">${keys.join(" ")}</th><td>${kbd({ keys, platform: "mac" })}</td><td>${kbd({ keys, platform: "other" })}</td></tr>`)
  .join("");
const kbdInPlace = [
  `<span class="kctx">Press ${kbd({ keys: ["mod", "K"], platform: "mac" })} to search.</span>`,
  render(h(Button, { variant: "primary" }, "Accept ", h(Kbd, { keys: ["enter"] }))),
  render(h(Button, {}, "Cancel ", h(Kbd, { keys: ["esc"] }))),
  `<span class="kmenu"><span>View as Markdown</span><span class="ktone">${kbd({ keys: ["mod", "M"], platform: "mac" })}</span></span>`,
].join("");
const kbdSurfaces = surfaceSteps
  .map((token) => `<div style="background:var(--${token})"><span class="meta">${token}</span><span class="ktone">${kbd({ keys: ["mod", "K"], platform: "mac" })}</span><span class="kdef">${kbd({}, "Esc")}</span></div>`)
  .join("");

// Card: plain, as a link in every state, with actions, and on every surface.
const { Card, CardTitle, CardDescription } = card;
const cardOf = (props, title, text, ...more) => render(h(Card, props, h(CardTitle, null, title), h(CardDescription, null, text), ...more));
const cardStates = [["Rest", {}], ["Hover", { "data-force": "hover" }], ["Pressed", { "data-force": "active" }], ["Focus", { "data-force": "focus" }]]
  .map(([name, extra]) => `<div class="cstate"><span class="meta">${name}</span>${cardOf({ href: "#card", tabIndex: -1, ...extra }, "Switch", "A setting that's on or off.")}</div>`)
  .join("");
const cardRelated = [["Link", "Going somewhere, inside text."], ["Switch", "A setting that's on or off."], ["Toggle group", "One choice from a few."], ["Tooltip", "Names an icon-only button."]]
  .map(([title, text]) => cardOf({ href: "#card" }, title, text))
  .join("");
const cardActions = cardOf({}, "Delete project", "Removes it and its history for everyone.", h("div", { className: "brow cpad" }, h(Button, { size: "sm" }, "Cancel"), h(Button, { size: "sm", variant: "danger" }, "Delete")));
const cardSurfaces = surfaceSteps
  .map((token) => `<div style="background:var(--${token})"><span class="meta">${token}</span>${cardOf({ href: "#card", tabIndex: -1 }, "Card", "On " + token.replace("surface-", "") + ".")}</div>`)
  .join("");

// Breadcrumb: short and long trails, held-still link states, narrow, on surfaces.
const crumbs = (items, props = {}) => render(h(Breadcrumb, { items, ...props }));
const shortTrail = [{ label: "Components", href: "#breadcrumb" }, { label: "Button" }];
const longTrail = [{ label: "Settings", href: "#breadcrumb" }, { label: "Workspace", href: "#breadcrumb" }, { label: "Members", href: "#breadcrumb" }, { label: "Roles", href: "#breadcrumb" }, { label: "Security", href: "#breadcrumb" }, { label: "Two-factor authentication" }];
const crumbStates = [["Rest", {}], ["Hover", { "data-force": "hover" }], ["Focus", { "data-force": "focus" }]]
  .map(([name, force]) => `<div class="cstate"><span class="meta">${name}</span>${crumbs(shortTrail).replace('<a href="#breadcrumb"', `<a href="#breadcrumb" tabindex="-1"${force["data-force"] ? ` data-force="${force["data-force"]}"` : ""}`)}<span class="bctitle">Button</span></div>`)
  .join("");
const crumbSurfaces = surfaceSteps.slice(0, 5)
  .map((token) => `<div style="background:var(--${token})"><span class="meta">${token}</span>${crumbs(shortTrail)}</div>`)
  .join("");

// Table: the component page's own tables, real.
const { Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell } = table;
const tableOf = (caption, heads, rows, { rowHeads = false, captionShown = false, stack, textColumn } = {}) =>
  render(h(Table, { stack },
    h(TableCaption, { hidden: !captionShown }, caption),
    h(TableHeader, null, h(TableRow, null, ...heads.map((x) => h(TableHead, { key: x }, x)))),
    h(TableBody, null, ...rows.map((cells, r) => h(TableRow, { key: r }, ...cells.map((c, i) => (rowHeads && i === 0 ? h(TableHead, { key: i }, c) : h(TableCell, { key: i, stacked: i === textColumn ? "text" : undefined, className: i > 0 ? "text-fg-secondary" : undefined }, c))))))));
const codeCell = (s) => h("code", { className: "tcode" }, s);
const stackedRows = [
  [codeCell("variant"), codeCell('"secondary" | "primary" | "ghost" | "danger"'), codeCell('"secondary"'), "How loud the button is."],
  [codeCell("size"), codeCell('"sm" | "md" | "lg"'), codeCell('"md"'), "Matches the input heights."],
  [codeCell("loading"), codeCell("boolean"), codeCell("false"), "Shows the spinner; keeps its width; ignores clicks."],
];
const stackedTable = tableOf("Button props", ["Prop", "Type", "Default", "What it does"], stackedRows, { rowHeads: true, stack: "form", textColumn: 3 });
const apiTable = tableOf("Button props", ["Prop", "Type", "Default", "What it does"], [
  [codeCell("variant"), codeCell('"secondary" | "primary" | "ghost" | "danger"'), codeCell('"secondary"'), "How loud the button is."],
  [codeCell("size"), codeCell('"sm" | "md" | "lg"'), codeCell('"md"'), "Matches the input heights."],
  [codeCell("loading"), codeCell("boolean"), codeCell("false"), "Shows the spinner; keeps its width; ignores clicks."],
  [codeCell("href"), codeCell("string"), "–", "Renders a link that looks like a button."],
]);
const keysTable = tableOf("Button keyboard", ["Keys", "What happens"], [
  [h(Kbd, { keys: ["enter"] }), "Presses it. As a toggle, switches it on or off."],
  [h(Kbd, { keys: ["space"] }), "The same as Enter."],
  [h(Kbd, { keys: ["tab"] }), "Moves focus to it and shows the ring."],
], { captionShown: true });
const contrastTable = tableOf("Button contrast", ["Pair", "Needs", "Measured"], [
  ["Primary label", "4.5", "5.05 – 7.37"],
  ["Secondary label", "4.5", "13.9 – 15.9"],
  ["Focus ring", "3", "7.60"],
], { rowHeads: true });

// Segmented control: sizes beside a button, icons, states and every surface. Held still;
// the slide runs in the app.
const seg = (props) => render(h(SegmentedControl, { onValueChange: () => {}, ...props }));
const pmOptions = ["pnpm", "npm", "yarn", "bun"].map((v) => ({ value: v, label: v }));
const segSizes = ["sm", "md", "lg"]
  .map((size) => `<div class="brow"><span class="meta segl">${size}</span>${seg({ label: "Install method " + size, size, value: "command", options: [{ value: "command", label: "Command" }, { value: "manual", label: "Manual" }] })}${render(h(Button, { size }, "Button"))}</div>`)
  .join("");
const sml = [{ value: "s", label: "Small" }, { value: "m", label: "Medium" }, { value: "l", label: "Large" }].map((o) => ({ ...o, label: o.label[0], spokenLabel: o.label }));
// A toolbar's surface, as the component page's dock draws it.
const inToolbar = (html) => `<span style="display:inline-flex;width:fit-content;padding:4px;border:1px solid var(--line-subtle);border-radius:var(--radius-card);background:var(--surface-1)">${html}</span>`;
const segForms = [
  ["Text", seg({ label: "Package manager", value: "npm", options: pmOptions })],
  ["Icons", seg({ label: "View", value: "grid", options: [{ value: "grid", label: "Grid", icon: h(lucide.LayoutGrid) }, { value: "list", label: "List", icon: h(lucide.List) }] })],
  ["Icon only", seg({ label: "Align", value: "left", options: [{ value: "left", label: "Align left", icon: h(lucide.AlignLeft), iconOnly: true }, { value: "center", label: "Align centre", icon: h(lucide.AlignCenter), iconOnly: true }, { value: "right", label: "Align right", icon: h(lucide.AlignRight), iconOnly: true }] })],
  ["Focus", seg({ label: "Package manager focus", value: "npm", options: pmOptions }).replace('aria-checked="true"', 'aria-checked="true" data-force="focus"')],
  ["One disabled", seg({ label: "Plan", value: "free", options: [{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }, { value: "team", label: "Team", disabled: true }] })],
  ["All disabled", seg({ label: "Plan disabled", value: "free", disabled: true, options: [{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }] })],
].map(([name, html]) => `<div class="cstate"><span class="meta">${name}</span>${html}</div>`).join("");
// plain: no track, inside a toolbar whose surface already holds it. Shown beside the
// default in the same toolbar, so the difference is the point.
const segToolbar = [
  ["With its track (the default)", inToolbar(seg({ label: "Size in a toolbar, with track", value: "m", options: sml }))],
  ["plain: no track", inToolbar(seg({ plain: true, label: "Size in a toolbar", value: "m", options: sml }))],
].map(([name, html]) => `<div class="cstate"><span class="meta">${name}</span>${html}</div>`).join("");
const segSurfaces = surfaceSteps
  .map((token) => `<div style="background:var(--${token})"><span class="meta">${token}</span>${seg({ label: "Size on " + token, value: "m", options: [{ value: "s", label: "S" }, { value: "m", label: "M" }, { value: "l", label: "L" }] })}</div>`)
  .join("");

// Text field: Input in a Field, rendered from their source and held still. A held state goes
// on the frame (data-force); invalid comes from the Field's invalid, its error already open.
const { Field: FieldRoot, FieldLabel, FieldDescription, FieldError, Input } = fieldParts;
const holdFrame = (html, state) => html.replace(/class="([^"]*field-frame)/, `data-force="${state}" class="$1`);
const inputOnly = (props, state) => {
  const html = render(h(Input, { "aria-label": "Example", ...props }));
  return state ? holdFrame(html, state) : html;
};
const invalidField = (state) => {
  const html = render(h(FieldRoot, { invalid: true }, h(Input, { "aria-label": "Email", defaultValue: "ada@" }), h(FieldError, null, "Enter an email address like name@example.com.")));
  return state ? holdFrame(html, state) : html;
};
const fieldStates = [
  ["Rest", inputOnly({ placeholder: "Placeholder" })],
  ["Hover", inputOnly({ placeholder: "Placeholder" }, "hover")],
  ["Focus", inputOnly({ defaultValue: "Ada Lovelace" }, "focus")],
  ["Filled", inputOnly({ defaultValue: "Ada Lovelace" })],
  ["Invalid", invalidField()],
  ["Invalid, focused", invalidField("focus")],
  ["Disabled", inputOnly({ defaultValue: "Ada Lovelace", disabled: true })],
  ["Read-only", inputOnly({ value: "ada@example.com", readOnly: true })],
].map(([name, html]) => `<div class="cstate"><span class="meta">${name}</span>${html}</div>`).join("");
const fieldSizes = ["sm", "md", "lg"]
  .map((size) => `<div class="brow fsize"><span class="meta segl">${size}</span>${inputOnly({ size, placeholder: "Search files" })}${render(h(Button, { size }, "Search"))}</div>`)
  .join("");
const fieldInside = [
  ["An icon before", inputOnly({ icon: h(lucide.Search), placeholder: "Search" })],
  ["Text before", inputOnly({ prefix: "https://", defaultValue: "acme.com" })],
  ["Text after", inputOnly({ suffix: "kg", defaultValue: "12", type: "number" })],
  ["One action at the end", inputOnly({ defaultValue: "Quarterly report", action: h(Button, { variant: "ghost", size: "xs", icon: h(lucide.X), label: "Clear" }) })],
  ["A password's own reveal", inputOnly({ type: "password", defaultValue: "correct horse" })],
].map(([name, html]) => `<div class="cstate"><span class="meta">${name}</span>${html}</div>`).join("");
const fieldWhole = [
  render(h(FieldRoot, { name: "email" }, h(FieldLabel, null, "Email"), h(FieldDescription, null, "We'll send your receipts here."), h(Input, { type: "email", defaultValue: "ada@example.com" }))),
  render(h(FieldRoot, { name: "password", invalid: true }, h(FieldLabel, null, "Password"), h(FieldDescription, null, "At least 12 characters."), h(Input, { type: "password", defaultValue: "hunter2" }), h(FieldError, null, "Use at least 12 characters."))),
  render(h(FieldRoot, { name: "company" }, h(FieldLabel, { optional: true }, "Company"), h(Input, {}))),
].join("");

// Tooltip: held open beside its trigger by TooltipPreview, in the page's flow (Base UI only
// draws a tooltip in a live page). The stage's gap is the 6px --anchor-gap. The wait and the
// entrance run in the app.
const tip = (props, trigger, side = "top") => `<div class="tstage" data-side="${side}">${render(h(TooltipPreview, props, trigger))}</div>`;
const iconBtn = (icon, label) => h(Button, { icon, label, variant: "ghost", size: "sm" });
const tipForms = [
  ["With a shortcut", tip({ content: "Copy", shortcut: ["mod", "C"] }, iconBtn(lucide.Copy, "Copy"))],
  ["Name only", tip({ content: "Share" }, iconBtn(lucide.Share, "Share"))],
  ["Wraps at 240px", tip({ content: "Moves it to the bin; you can restore it for thirty days from Settings." }, iconBtn(lucide.Trash2, "Delete"))],
  ["Below, or flipped", tip({ content: "Notifications" }, iconBtn(lucide.Bell, "Notifications"), "bottom")],
  ["Right", tip({ content: "Hide sidebar", shortcut: ["mod", "B"] }, iconBtn(lucide.PanelLeft, "Hide sidebar"), "right")],
].map(([name, html]) => `<div class="cstate"><span class="meta">${name}</span>${html}</div>`).join("");
const tipSurfaces = surfaceSteps
  .map((token) => `<div style="background:var(--${token})"><span class="meta">${token}</span>${tip({ content: "Copy", shortcut: ["mod", "C"] }, iconBtn(lucide.Copy, "Copy on " + token))}</div>`)
  .join("");
const ms = (seconds) => `${Math.round(seconds * 1000)}ms`;
const revealIn = motion.roles.reveal.animate.transition;
const revealOut = motion.roles.reveal.exit.transition;
const tipTiming = tableOf("Tooltip timing", ["Moment", "Time", "From"], [
  ["Wait before showing", `${motion.timing.tooltipShow}ms`, codeCell("timing.tooltipShow")],
  ["Entrance: fade, 96% and 4px from the trigger", ms(revealIn.duration), codeCell("motionRole.reveal")],
  ["Exit: fade", ms(revealOut.duration), codeCell("motionRole.reveal")],
  ["Next one shows at once if within", `${motion.timing.tooltipSkip}ms`, codeCell("timing.tooltipSkip")],
  ["Hiding after the pointer or focus leaves", "at once", "–"],
]);

// Toast: held still with ToastPreview, the same markup the stack shows. The deck is
// drawn here with the component's own numbers: 12px up and 5% smaller per step.
const tp = (props) => render(h(ToastPreview, props));
const undo = { label: "Undo", onClick: () => {} };
const toastKinds = [
  ["Plain", tp({ title: "Link copied" })],
  ["Success", tp({ kind: "success", title: "Saved" })],
  ["Warning, with a description", tp({ kind: "warning", title: "Storage almost full", description: "You've used 95% of your space." })],
  ["Error, with an action", tp({ kind: "error", title: "Couldn't upload", description: "The file is over 50 MB.", action: { label: "Try again", onClick: () => {} } })],
  ["With an action", tp({ title: "Moved 3 files to the bin", action: undo })],
].map(([name, html]) => `<div class="cstate"><span class="meta">${name}</span>${html}</div>`).join("");
const deckToasts = [tp({ kind: "success", title: "Saved" }), tp({ title: "Moved 3 files to the bin", action: undo }), tp({ kind: "success", title: "Published" })];
const toastDeck = `<div class="tdeck">${deckToasts.map((html, i) => `<div style="--i:${2 - i}">${html}</div>`).join("")}</div>`;
const toastOpen = `<div class="topen">${deckToasts.join("")}</div>`;
const toastSurfaces = surfaceSteps
  .map((token) => `<div style="background:var(--${token})"><span class="meta">${token}</span>${tp({ kind: "success", title: "Saved" })}</div>`)
  .join("");
const toastTiming = tableOf("Toast timing", ["Moment", "Time", "From"], [
  ["Stays: a plain message", `${motion.timing.toast / 1000}s`, codeCell("timing.toast")],
  ["Stays: with an action", `${motion.timing.toastAction / 1000}s`, codeCell("timing.toastAction")],
  ["Stays: an error", "until closed", "–"],
  ["Arrives from the bottom edge", ms(motion.roles.notify.animate.transition.default.visualDuration), codeCell("motionRole.notify")],
  ["The others make room; the deck opens", ms(motion.roles.layout.visualDuration), codeCell("motionRole.layout")],
  ["Leaves, drifting 24px", ms(motion.roles.notify.exit.transition.duration), codeCell("motionRole.notify")],
]);

// Menu: its real parts, held open and still by DropdownMenuPreview (Base UI only draws a
// menu in a live page), under the trigger. The Share submenu sits beside its item.
const dm = menuParts;
const noop = () => {};
const menuEl = (...children) => h(Fragment, null, h(Button, { variant: "ghost", icon: h(lucide.Ellipsis), label: "More actions" }), h(dm.DropdownMenuPreview, null, ...children));
const fullMenu = menuEl(
  h(dm.DropdownMenuItem, { icon: h(lucide.Pencil), shortcut: ["mod", "E"] }, "Edit"),
  h(dm.DropdownMenuItem, { icon: h(lucide.Copy), shortcut: ["mod", "D"] }, "Duplicate"),
  h(dm.DropdownMenuSub, null, h(dm.DropdownMenuSubTrigger, { icon: h(lucide.Share) }, "Share"), h(dm.DropdownMenuSubContent, null, h(dm.DropdownMenuItem, { icon: h(lucide.Link) }, "Copy link"), h(dm.DropdownMenuItem, { icon: h(lucide.Mail) }, "Email"))),
  h(dm.DropdownMenuSeparator),
  h(dm.DropdownMenuGroup, null, h(dm.DropdownMenuLabel, null, "View"), h(dm.DropdownMenuCheckboxItem, { checked: true, onCheckedChange: noop }, "Show hidden files")),
  h(dm.DropdownMenuRadioGroup, { value: "name", onValueChange: noop }, h(dm.DropdownMenuLabel, null, "Sort by"), h(dm.DropdownMenuRadioItem, { value: "name" }, "Name"), h(dm.DropdownMenuRadioItem, { value: "date" }, "Date modified"), h(dm.DropdownMenuRadioItem, { value: "size" }, "Size")),
  h(dm.DropdownMenuSeparator),
  h(dm.DropdownMenuItem, { disabled: true }, "Archive"),
  h(dm.DropdownMenuItem, { variant: "danger", icon: h(lucide.Trash2) }, "Delete"),
);
const menuOpen = `<div class="mstage">${render(fullMenu)}</div>`;
// Each state of an item, held still in a menu of its own. Highlighted is Base UI's
// data-highlighted; pressed is :active, held by data-force.
const stateMenu = (label, item, force) => {
  const html = render(menuEl(item));
  const held = { focus: 'data-highlighted=""', "focus active": 'data-highlighted="" data-force="active"' }[force];
  return `<div class="cstate"><span class="meta">${label}</span><div class="mstage mone">${held ? html.replace('data-menu-item=""', `data-menu-item="" ${held}`) : html}</div></div>`;
};
const menuStates = [
  stateMenu("Rest", h(dm.DropdownMenuItem, { icon: h(lucide.Pencil), shortcut: ["mod", "E"] }, "Edit")),
  stateMenu("Highlighted (pointer or keys)", h(dm.DropdownMenuItem, { icon: h(lucide.Pencil), shortcut: ["mod", "E"] }, "Edit"), "focus"),
  stateMenu("Pressed (choosing)", h(dm.DropdownMenuItem, { icon: h(lucide.Pencil), shortcut: ["mod", "E"] }, "Edit"), "focus active"),
  stateMenu("Danger, highlighted", h(dm.DropdownMenuItem, { variant: "danger", icon: h(lucide.Trash2) }, "Delete"), "focus"),
  stateMenu("Disabled", h(dm.DropdownMenuItem, { disabled: true, icon: h(lucide.Archive) }, "Archive")),
  stateMenu("Tick", h(dm.DropdownMenuCheckboxItem, { checked: true, onCheckedChange: noop }, "Show hidden files")),
  stateMenu("Radio, chosen", h(dm.DropdownMenuRadioGroup, { value: "name", onValueChange: noop }, h(dm.DropdownMenuRadioItem, { value: "name" }, "Name"))),
  stateMenu("Disabled, with its reason", h(dm.DropdownMenuItem, { disabled: true, description: "Only the owner can archive" }, "Archive")),
].join("");
const menuTiming = tableOf("Menu timing", ["Moment", "Time", "From"], [
  ["Opens: fade, 96% and 4px from the trigger", ms(motion.roles.reveal.animate.transition.duration), codeCell("motionRole.reveal")],
  ["Closes: fade", ms(motion.roles.reveal.exit.transition.duration), codeCell("motionRole.reveal")],
  ["A submenu opens after pointing for", `${motion.timing.menuSubOpen}ms`, codeCell("timing.menuSubOpen")],
  ["It closes after the pointer settles elsewhere for", `${motion.timing.menuSubClose}ms`, codeCell("timing.menuSubClose")],
  ["The highlight moves", "at once", "–"],
]);

// Sheet: the real parts, held open and still by SheetPreview inside a stage instead of over
// the whole page (Base UI only draws a sheet in a live page).
const sh = sheetParts;
const inputCls = "h-control-md w-full rounded-control border border-line-strong bg-lift px-3 text-body-md text-fg-default";
const fieldEl = (id, label, value) => h("div", { className: "flex flex-col gap-related" }, h("label", { htmlFor: id, className: "text-label-md text-fg-secondary" }, label), h("input", { id, className: inputCls, defaultValue: value }));
const sheetEl = (props, ...body) =>
  h(sh.SheetPreview, props,
    h(sh.SheetHeader, null, h(sh.SheetTitle, null, "Edit profile"), h(sh.SheetDescription, null, "How others see you on the team.")),
    ...body,
    h(sh.SheetFooter, null, h(sh.SheetClose, null, h(Button, null, "Cancel")), h(Button, { variant: "primary" }, "Save")));
const sheetRight = `<div class="shstage">${(render(sheetEl({ side: "right", size: "md" }, fieldEl("sh-name", "Name", "Ada Lovelace"), fieldEl("sh-email", "Email", "ada@example.com"))))}</div>`;
const sheetBottom = `<div class="shstage">${(render(sheetEl({ side: "bottom" }, fieldEl("sh-name-2", "Name", "Ada Lovelace"))))}</div>`;
const sheetTiming = tableOf("Sheet timing", ["Moment", "Time", "From"], [
  ["Slides in from its edge (spring)", ms(motion.roles.sheet.animate.transition.default.visualDuration), codeCell("motionRole.sheet")],
  ["Fades in as it starts", ms(motion.roles.sheet.animate.transition.opacity.duration), codeCell("motionRole.sheet")],
  ["Slides back out", ms(motion.roles.sheet.exit.transition.default.duration), codeCell("motionRole.sheet")],
  ["The scrim fades in, and out", `${ms(motion.roles.scrim.animate.transition.duration)}, ${ms(motion.roles.scrim.exit.transition.duration)}`, codeCell("motionRole.scrim")],
]);

// Code block: CodeBlock and InstallCommand are async server components, which renderToStaticMarkup
// can't wait for, so the page does their two steps: highlight() on the server, then the frame each renders.
const { highlight, CodeBlockFrame, InstallCommandFrame, CommandLine, Code } = codeParts;
const codeOf = async (code, { lang = "tsx", title, lines, ...props } = {}) =>
  render(h(CodeBlockFrame, { title: title ?? lang, html: await highlight(code, lang, lines), text: code, ...props }));
const usageSrc = `import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

// One icon button, named for screen readers, with its shortcut on hover.
export function CopyButton({ onCopy }: { onCopy: () => void }) {
  return (
    <Tooltip content="Copy" shortcut={["mod", "C"]}>
      <Button icon={Copy} label="Copy" variant="ghost" onClick={onCopy} />
    </Tooltip>
  );
}`;
const diffSrc = `export function SaveBar({ save }: { save: () => Promise<void> }) {
  return (
    <Button
      variant="primary"
      onClick={async () => {
        await save();
        toast("Saved"); // [!code --]
        toast.success("Saved"); // [!code ++]
      }}
    >
      Save
    </Button>
  );
}`;
const longSrc = read("components/ui/segmented-control.tsx").trim();
const codeUsage = await codeOf(usageSrc, { title: "components/copy-button.tsx", lines: [10] });
const codeLong = await codeOf(longSrc, { title: "components/ui/segmented-control.tsx", lineNumbers: true });
const codeDiff = await codeOf(diffSrc, { title: "components/save-bar.tsx", lineNumbers: true });
const installs = installCommands("button");
const codeLine = render(h(CommandLine, { label: "Install", hint: "Run this in your project's terminal.", commands: installs }));
const codeInstall = render(h(InstallCommandFrame, { commands: Object.fromEntries(await Promise.all(Object.entries(installs).map(async ([k, v]) => [k, { html: await highlight(v, "bash"), text: v }]))) }));
// Copy held still: at rest, hovered, focused, and copied (the two icons' opacities swapped, "Copied" announced).
const checkSrc = "npm run check";
const codeCheck = await codeOf(checkSrc, { lang: "bash" });
const holdCopy = (html, force) => html.replace('aria-label="Copy code"', `aria-label="Copy code" data-force="${force}"`);
const copied = (html) => html.replace(/(aria-label="Copy code"[^>]*>[\s\S]*?)opacity:1([\s\S]*?)opacity:0([\s\S]*?)<span class="sr-only" aria-live="polite"><\/span>/, '$1opacity:0$2opacity:1$3<span class="sr-only" aria-live="polite">Copied</span>');
const copyStates = [["Rest", codeCheck], ["Hover", holdCopy(codeCheck, "hover")], ["Focus", holdCopy(codeCheck, "focus")], ["Copied", copied(codeCheck)]]
  .map(([label, html]) => `<div><span class="meta">${label}</span>${html}</div>`)
  .join("");
if (!copyStates.includes(">Copied</span>")) throw new Error("The copied specimen didn't match the copy button's markup.");
const codeSurfaces = surfaceSteps.slice(0, 5)
  .map((token) => `<div style="background:var(--${token})"><span class="meta">${token}</span>${codeCheck}</div>`)
  .join("");
// Steps: both layouts, real, with a one-line command in the first step.
const { Steps, Step } = stepsParts;
const stepsOf = () =>
  render(
    h(Steps, null,
      h(Step, { title: "Add it to your project", description: "Brings the theme and the small files it uses." }, h(CommandLine, { command: "npx morph-ds add button" })),
      h(Step, { title: "Use it in a screen", description: "Import it at the top of the file, then place it where it goes." }),
      h(Step, { title: "Run the check", description: "It catches anything the system's rules don't allow." }),
    ),
  );
const stepsWide = stepsOf();
const codeInline = `<p class="text-body-md text-fg-default">Run ${render(h(Code, null, "npm run check"))} before committing, and ${render(h(Code, null, "--code-comment"))} keeps comments readable.</p>`;
const codeTiming = tableOf("Code block timing", ["Moment", "Time", "From"], [
  ["The copy icon crossfades to a tick, and back", ms(motion.roles.fade.duration), codeCell("motionRole.fade")],
  ["The tick stays", `${motion.timing.copied / 1000}s`, codeCell("timing.copied")],
  ["Show all, or View code when attached, opens it (spring)", ms(motion.roles.layout.visualDuration), codeCell("motionRole.layout")],
  ["A new install command fades in", ms(motion.roles.fade.duration), codeCell("motionRole.fade")],
]);

// Sidebar: the real parts, in a stage of their own height instead of the whole screen.
const sb = sidebarParts;
const L = lucide;
const appNav = (current, { open = true, subOpen = false } = {}) =>
  h(sb.SidebarProvider, { defaultOpen: open, className: "h-full" },
    h(sb.Sidebar, null,
      h(sb.SidebarHeader, null, h("span", { className: "size-4 rounded-inline bg-brand" }), h("span", { className: "text-label-md text-fg-default" }, "Northwind")),
      h(sb.SidebarContent, null,
        h(sb.SidebarGroup, null,
          h(sb.SidebarGroupLabel, null, "Workspace"),
          h(sb.SidebarMenu, null,
            h(sb.SidebarMenuItem, null, h(sb.SidebarMenuButton, { href: "#sidebar", icon: h(L.House), isActive: current === "home" }, "Home")),
            h(sb.SidebarMenuItem, null, h(sb.SidebarMenuButton, { href: "#sidebar", icon: h(L.Inbox), badge: 3, isActive: current === "inbox" }, "Inbox")),
            h(sb.SidebarMenuItem, { defaultOpen: subOpen },
              h(sb.SidebarMenuButton, { href: "#sidebar", icon: h(L.Folder), isActive: current === "projects" }, "Projects"),
              h(sb.SidebarMenuSub, null, ...["Atlas", "Borealis", "Cascade"].map((p) => h(sb.SidebarMenuSubItem, { key: p }, h(sb.SidebarMenuSubButton, { href: "#sidebar", isActive: current === p }, p))))),
            h(sb.SidebarMenuItem, null, h(sb.SidebarMenuButton, { href: "#sidebar", icon: h(L.CalendarDays), isActive: current === "calendar" }, "Calendar")))),
        h(sb.SidebarGroup, null,
          h(sb.SidebarGroupLabel, null, "Team"),
          h(sb.SidebarMenu, null,
            h(sb.SidebarMenuItem, null, h(sb.SidebarMenuButton, { href: "#sidebar", icon: h(L.Users), isActive: current === "people" }, "People")),
            h(sb.SidebarMenuItem, null, h(sb.SidebarMenuButton, { href: "#sidebar", icon: h(L.ChartColumn), isActive: current === "reports" }, "Reports"))))),
      h(sb.SidebarFooter, null, h(sb.SidebarMenu, null, h(sb.SidebarMenuItem, null, h(sb.SidebarMenuButton, { href: "#sidebar", icon: h(L.Settings) }, "Settings"))))),
    h(sb.SidebarInset, null,
      h("header", { className: "flex h-header shrink-0 items-center gap-related border-b border-line-subtle px-3" }, h(sb.SidebarTrigger, null), h("span", { className: "text-label-md text-fg-default" }, "Inbox"))));
const sbStage = (el) => `<div class="sbstage">${render(el)}</div>`;
const sidebarOpen = sbStage(appNav("inbox"));
const sidebarRail = sbStage(appNav("Atlas", { open: false }));
const sidebarSub = sbStage(appNav("Atlas"));
const docsSections = ["Preview", "Installation", "API", "Keyboard", "Accessibility"].map((label) => ({ id: `sb-${label.toLowerCase()}`, label }));
const sidebarDocs = sbStage(
  h(sb.SidebarProvider, { className: "h-full" },
    h(sb.Sidebar, { collapsible: "offcanvas", label: "Library" },
      h(sb.SidebarHeader, null, h("span", { className: "size-4 rounded-inline bg-brand" }), h("span", { className: "text-label-md text-fg-default" }, "Design System")),
      h(sb.SidebarContent, null,
        h(sb.SidebarGroup, null,
          h(sb.SidebarGroupLabel, null, "Components"),
          h(sb.SidebarMenu, null,
            ...["Kbd", "Card", "Button", "Breadcrumb"].map((name) =>
              h(sb.SidebarMenuItem, { key: name },
                h(sb.SidebarMenuButton, { href: "#sidebar", isActive: name === "Button" }, name),
                name === "Button" ? h(sb.SidebarSections, { sections: docsSections }) : null)))))),
    h(sb.SidebarInset, null, h("header", { className: "flex h-header shrink-0 items-center gap-related border-b border-line-subtle px-3" }, h(sb.SidebarTrigger, null), h("span", { className: "text-label-md text-fg-default" }, "Button")))),
);
// Item states, held still: the same item at rest, hovered, focused, and as the current page.
const itemOf = (props, force) => {
  const html = render(h(sb.SidebarProvider, { className: "h-auto bg-transparent" }, h(sb.Sidebar, { collapsible: "none" }, h(sb.SidebarMenu, null, h(sb.SidebarMenuItem, null, h(sb.SidebarMenuButton, { href: "#sidebar", icon: h(L.Inbox), badge: 3, ...props }, "Inbox"))))));
  return force ? html.replace('<a href="#sidebar"', `<a href="#sidebar" data-force="${force}"`) : html;
};
const sidebarStates = [["Rest", {}, ""], ["Hover", {}, "hover"], ["Focus", {}, "focus"], ["Current page", { isActive: true }, ""]]
  .map(([label, props, force]) => `<div><span class="meta">${label}</span>${itemOf(props, force)}</div>`)
  .join("");
if ((sidebarStates.match(/data-force=/g) ?? []).length !== 2) throw new Error("The sidebar item states didn't find the item's link.");
const sidebarTiming = tableOf("Sidebar timing", ["Moment", "Time", "From"], [
  ["The current page's fill travels (spring)", ms(motion.roles.layout.visualDuration), codeCell("motionRole.layout")],
  ["Collapses to the rail, and back (spring)", ms(motion.roles.layout.visualDuration), codeCell("motionRole.layout")],
  ["Labels fade out, and in", ms(motion.roles.fade.duration), codeCell("motionRole.fade")],
  ["A place's pages fold open and shut (spring)", ms(motion.roles.layout.visualDuration), codeCell("motionRole.layout")],
  ["A rail tooltip waits", `${motion.timing.tooltipShow}ms`, codeCell("timing.tooltipShow")],
]);

// The page's view switches: the system's Segmented control, each setting one attribute on <html>.
// "" clears it. The page script moves the pill, since the page isn't a React app.
const viewSwitch = (label, attr, options, value) =>
  `<div class="sw" data-attr="${attr}" data-values='${JSON.stringify(options.map(([v]) => v))}'><span aria-hidden="true">${label}</span>${seg({ label, value: value || "none", options: options.map(([v, l]) => ({ value: v || "none", label: l })) })}</div>`;

/* ---------- Icons, from lucide-react ---------- */
const iconDir = join(base, "node_modules/lucide-react/dist/esm/icons");
const iconData = (name) => {
  let src = readFileSync(join(iconDir, `${name}.mjs`), "utf8");
  for (let a; (a = /export \{ default \} from '\.\/([\w-]+)\.mjs'/.exec(src)); ) src = readFileSync(join(iconDir, `${a[1]}.mjs`), "utf8");
  const { node } = Function(`return ${/const __iconData = (\{[\s\S]*?\n\});/.exec(src)[1]}`)();
  return node.map(([tag, attrs]) => [tag, Object.fromEntries(Object.entries(attrs).filter(([k]) => k !== "key"))]);
};
const iconNames = ["search", "bell", "mail", "calendar", "settings", "user", "folder", "inbox", "house", "plus", "x", "check", "chevron-down", "chevron-right", "arrow-right", "pencil", "copy", "trash-2", "download", "funnel", "ellipsis", "star", "info", "triangle-alert", "circle-check", "lock", "eye", "sparkles", "file-text", "users", "message-square", "clock"];
const icons = Object.fromEntries(iconNames.map((n) => [n, iconData(n)]));

/* ---------- Rules and states, from llms.txt ---------- */
const llms = read("public/llms.txt");
const rules = [...llms.slice(llms.indexOf("## Rules for agents")).matchAll(/^(\d+)\. (.+)$/gm)].map(([, n, text]) => {
  const cut = text.search(/[:.](\s|$)/);
  return { n, title: cut > 0 ? text.slice(0, cut) : text, text };
});

/* ---------- Components ---------- */
const components = readdirSync(join(base, "components/ui")).filter((f) => f.endsWith(".tsx")).map((f) => f.replace(".tsx", ""));

/* ---------- Health: the checks, run now ---------- */
const contrast = run(["scripts/check-contrast.mjs"]);
const type = run(["scripts/check-type.mjs"]);
const rulesRun = run(["scripts/check-rules.mjs"]);
const pairings = (contrast.out.match(/^ok /gm) || []).length;
const git = (args) => { try { return execFileSync("git", args, { cwd: base, encoding: "utf8" }).trim(); } catch { return ""; } };
const commit = git(["rev-parse", "--short", "HEAD"]);
const dirty = git(["status", "--porcelain"]).length > 0;
const built = new Date().toISOString().slice(0, 16).replace("T", " ");
const health = [
  [contrast.ok, contrast.ok ? `${pairings} contrast groups pass on both canvases` : "Contrast check failing"],
  [type.ok, type.ok ? `${sizes.length} type sizes on the 4px grid, ${roles.length} roles` : "Type check failing"],
  [rulesRun.ok, rulesRun.ok ? `${rules.length} rules, no violations` : "Rule violations"],
];

const motionBundle = readFileSync(join(base, "node_modules/motion/dist/motion.js"), "utf8");
if (motionBundle.includes("</script")) throw new Error("motion bundle contains a closing script tag");

/* ---------- The page ---------- */
const nav = [["overview", "Overview"], ["colour", "Colour"], ["type", "Type"], ["layout", "Layout"], ["icons", "Icons"], ["motion", "Motion"], ["states", "States"], ["button", "Button"], ["kbd", "Kbd"], ["card", "Card"], ["breadcrumb", "Breadcrumb"], ["table", "Table"], ["segmented", "Segmented"], ["field", "Text field"], ["tooltip", "Tooltip"], ["toast", "Toast"], ["menu", "Menu"], ["sheet", "Sheet"], ["steps", "Steps"], ["code", "Code block"], ["sidebar", "Sidebar"], ["rules", "Rules"]];
const intents = ["brand", "positive", "warning", "danger"];
const fgTokens = [["fg-default", 7], ["fg-secondary", 4.5], ["fg-tertiary", 4.5], ["fg-disabled", 3], ["fg-brand", 4.5], ["fg-positive", 4.5], ["fg-warning", 4.5], ["fg-danger", 4.5]];
const lineTokens = ["line-subtle", "line-default", "line-strong", "line-focus", "line-brand", "line-positive", "line-warning", "line-danger"];
const surfaceUse = { recess: "Quietened content", 0: "Canvas", 1: "Cards, panels", 2: "Inputs, controls", 3: "Dialogs, drawers", 4: "Menus, popovers" };
const sample = { display: "Ship it", title: "Projects", heading: "Recent activity", body: "The quick brown fox jumps over the lazy dog.", label: "Save changes", caption: "Edited 2 minutes ago", code: "npm run check" };
const roleSample = (name) => sample[Object.keys(sample).find((k) => name.includes(k))] ?? "Aa";

const html = `<title>Design System Library</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&family=Geist+Mono:wght@400;500&display=swap">
<style>
${builtCss}
/* Generated by scripts/build-library.mjs from commit ${commit}${dirty ? " (with uncommitted changes)" : ""} on ${built}. Do not edit: run npm run library:build. */
${tokenCss}

/* The page's ground, outside any layer: the host page around an artifact may style body, and unlayered rules beat layered ones. */
:root, :root > body { background: var(--surface-0); color: var(--fg-default); color-scheme: dark; }
/* A held-open submenu beside its item (Share, the third), where Base UI's positioner would place it. Unlayered, to win over the component's own styles. */
.mstage [role="menu"] [role="menu"] { position: absolute; inset: auto; left: calc(100% - 0.375rem); top: 70px; }
/* A held-open sheet fills its stage instead of the screen. Unlayered, to win over the component's own styles. */
.shstage { position: relative; height: 440px; overflow: hidden; border-radius: var(--radius-panel); background: var(--surface-1); box-shadow: inset 0 0 0 1px var(--line-default); }
/* Page: in the base layer, so a component's own utility classes always win over the page's styles. */
@layer base {
:root { --font-geist-sans: "Geist"; --font-geist-mono: "Geist Mono"; }
@keyframes spin { to { transform: rotate(1turn); } }
@keyframes pulse { 50% { opacity: 0.5; } }
.animate-spin { animation: var(--animate-spin); }
.animate-pulse { animation: var(--animate-pulse); }
* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: var(--family-text); font-size: var(--size-14); line-height: var(--leading-14); }
/* The page's own notes: a component's code (which has classes, or sits in a <pre>) keeps its own look. */
code:not([class]):not(pre code) { font-family: var(--family-code); font-size: 0.8125rem; background: var(--surface-2); border: 1px solid var(--line-subtle); border-radius: var(--radius-inline); padding: 0 4px; }
.shell { max-width: 1240px; margin: 0 auto; padding-block: 40px 96px; padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 48px; }
.side { position: sticky; top: calc(24px + env(safe-area-inset-top, 0px)); align-self: start; display: flex; flex-direction: column; gap: 28px; max-height: calc(100dvh - 48px); overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--line-default) transparent; }
.brand { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: var(--size-16); }
.mark { width: 22px; height: 22px; border-radius: var(--radius-control); background: var(--brand); }
.eyebrow { margin: 0 0 8px; font-size: var(--size-12); line-height: var(--leading-12); font-weight: 500; letter-spacing: 0.04em; text-transform: uppercase; color: var(--fg-tertiary); }
.side nav ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
.side nav a { display: block; padding: 6px 10px; border-radius: var(--radius-control); color: var(--fg-secondary); text-decoration: none; font-weight: 500; }
.side nav a:hover { background: var(--surface-2); color: var(--fg-default); }
.switches { display: flex; flex-direction: column; gap: 14px; }
.sw { display: flex; flex-direction: column; gap: 6px; }
.sw > span { font-size: var(--size-12); line-height: var(--leading-12); color: var(--fg-secondary); }
.sw > [role="radiogroup"] { align-self: flex-start; }
main { min-width: 0; display: flex; flex-direction: column; }
main > section { padding-top: 40px; margin-top: 40px; border-top: 1px solid var(--line-subtle); scroll-margin-top: 16px; display: flex; flex-direction: column; gap: 20px; }
main > section:first-child { border-top: 0; margin-top: 0; padding-top: 0; }
h1, h2, h3 { margin: 0; }
h2 { font-size: var(--size-24); line-height: var(--leading-24); font-weight: 600; letter-spacing: -0.015em; }
h3 { font-size: var(--size-14); line-height: var(--leading-14); font-weight: 500; color: var(--fg-secondary); }
p { margin: 0; }
.note { color: var(--fg-secondary); max-width: 68ch; }
.spec { display: flex; flex-direction: column; gap: 10px; }
.panel { border: 1px solid var(--line-default); border-radius: var(--radius-card); background: var(--surface-1); padding: 16px; min-width: 0; }
.scroll { overflow-x: auto; border: 1px solid var(--line-default); border-radius: var(--radius-card); }
table { border-collapse: collapse; width: 100%; }
th, td { text-align: left; padding: 10px 12px; border-top: 1px solid var(--line-subtle); vertical-align: middle; }
thead th { border-top: 0; background: var(--surface-1); font-size: var(--size-12); line-height: var(--leading-12); font-weight: 500; color: var(--fg-tertiary); white-space: nowrap; }
.meta { font-family: var(--family-code); font-size: var(--size-12); line-height: var(--leading-12); color: var(--fg-tertiary); font-variant-numeric: tabular-nums; white-space: nowrap; }
.ok { color: var(--fg-positive); } .bad { color: var(--fg-danger); }

/* Overview */
.hero { display: flex; flex-direction: column; gap: 12px; }
.health { display: flex; flex-wrap: wrap; gap: 8px 20px; }
.health span { display: inline-flex; align-items: center; gap: 6px; color: var(--fg-secondary); }
.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 13rem), 1fr)); gap: 12px; }
.tile { display: flex; flex-direction: column; gap: 6px; padding: 16px; border-radius: var(--radius-card); background: var(--surface-1); border: 1px solid var(--line-default); text-decoration: none; color: inherit; }
.tile:hover { background: var(--surface-2); }
.tile b { font-size: var(--size-16); line-height: var(--leading-16); font-weight: 600; }
.tile span { color: var(--fg-tertiary); font-size: var(--size-13); }

/* Colour */
.ladder { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-radius: var(--radius-card); overflow: hidden; border: 1px solid var(--line-default); }
.ladder div { padding: 12px; min-height: 104px; display: flex; flex-direction: column; justify-content: space-between; gap: 4px; }
.ladder b { font-weight: 600; } .ladder span { font-size: var(--size-12); color: var(--fg-secondary); }
.cell { display: flex; flex-direction: column; gap: 2px; }
.aa { font-weight: 500; font-size: var(--size-16); }
.chip { display: inline-flex; align-items: center; height: var(--control-sm); padding: 0 10px; border-radius: var(--radius-control); font-weight: 500; white-space: nowrap; }
.ramps { display: flex; flex-direction: column; gap: 10px; }
.ramp { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 10px; align-items: center; }
.ramp > span { font-family: var(--family-code); font-size: var(--size-12); color: var(--fg-secondary); }
.swatches { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 3px; }
.swatches i { display: block; height: 32px; border-radius: 4px; border: 1px solid color-mix(in srgb, var(--fg-default) 8%, transparent); }
.lines { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 11rem), 1fr)); gap: 10px; }
.lineswatch { padding: 12px; border-radius: var(--radius-control); background: var(--surface-1); display: flex; flex-direction: column; gap: 4px; }
.depth { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; padding: 24px; border-radius: var(--radius-card); background: var(--surface-0); border: 1px solid var(--line-subtle); }
.depth div { height: 80px; border-radius: var(--radius-card); display: flex; align-items: flex-end; padding: 10px; font-size: var(--size-12); color: var(--fg-secondary); }

/* Type */
.roles { display: flex; flex-direction: column; }
.role { display: grid; grid-template-columns: 150px minmax(0, 1fr) 150px; gap: 16px; align-items: baseline; padding: 14px 0; border-top: 1px solid var(--line-subtle); }
.role:first-child { border-top: 0; }
.role > :nth-child(2) { min-width: 0; overflow-wrap: anywhere; }
.sizes { display: flex; flex-wrap: wrap; gap: 8px 18px; align-items: baseline; }

/* Layout */
.bars { display: grid; grid-template-columns: 140px minmax(0, 1fr); gap: 10px 16px; align-items: center; }
.bar { height: 14px; border-radius: 3px; background: var(--brand-subtle); border: 1px solid var(--line-brand); max-width: 100%; }
.boxes { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end; }
.box { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.box i { display: block; background: var(--surface-3); border: 1px solid var(--line-default); }

/* Icons */
.iset { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 6px; }
.iset div { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 4px 8px; border-radius: var(--radius-control); background: var(--surface-1); border: 1px solid var(--line-subtle); min-width: 0; }
.iset small { font-family: var(--family-code); font-size: 10px; color: var(--fg-tertiary); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
svg.icon > * { vector-effect: non-scaling-stroke; }
.with-icon { display: flex; align-items: flex-start; gap: 8px; }

/* Motion */
.mroles { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr)); gap: 12px; }
.mrole { border: 1px solid var(--line-default); border-radius: var(--radius-card); background: var(--surface-1); display: flex; flex-direction: column; min-width: 0; }
.mrole header { padding: 12px 14px 8px; display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.mrole header b { font-family: var(--family-code); font-weight: 500; color: var(--fg-brand); }
.stage { position: relative; height: 160px; overflow: hidden; margin: 0 10px 10px; border-radius: var(--radius-control); background: var(--surface-0); border: 1px solid var(--line-subtle); }
.stage .act { position: absolute; left: 10px; top: 10px; z-index: 1; }
.btn { display: inline-flex; align-items: center; gap: 8px; height: var(--control-sm); padding: 0 12px; border-radius: var(--radius-control); border: 1px solid var(--line-default); background: var(--surface-2); font-weight: 500; cursor: pointer; }
.btn:hover { background: var(--surface-3); } .btn:active { background: var(--surface-4); }
.btn.primary { background: var(--brand); color: var(--fg-on-brand); border-color: transparent; }
.btn.primary:hover { background: var(--brand-hover); } .btn.primary:active { background: var(--brand-pressed); }
.pop { position: absolute; left: 10px; top: 52px; width: 160px; padding: 4px; border-radius: var(--radius-card); background: var(--surface-4); border: 1px solid var(--line-default); box-shadow: var(--depth-4); transform-origin: top left; z-index: 3; }
.pop span { display: block; padding: 6px 8px; border-radius: 4px; }
.scrim { position: absolute; inset: 0; background: var(--scrim); z-index: 4; }
.dialog { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: min(240px, calc(100% - 24px)); padding: 14px; border-radius: var(--radius-overlay); background: var(--surface-3); border: 1px solid var(--line-default); box-shadow: var(--depth-3); z-index: 5; display: flex; flex-direction: column; gap: 6px; }
.panelx { position: absolute; top: 0; right: 0; bottom: 0; width: 60%; padding: 12px; background: var(--surface-1); border-left: 1px solid var(--line-default); box-shadow: var(--depth-3); z-index: 5; }
.toasts { position: absolute; right: 10px; bottom: 10px; display: flex; flex-direction: column; gap: 6px; z-index: 6; width: min(200px, calc(100% - 20px)); }
.toast { padding: 8px 10px; border-radius: var(--radius-card); background: var(--surface-4); border: 1px solid var(--line-default); font-size: var(--size-13); }
.lane { position: absolute; left: 10px; right: 10px; top: 72px; height: 44px; border-radius: 22px; background: var(--surface-2); border: 1px solid var(--line-subtle); }
.dot { position: absolute; left: 4px; top: 4px; height: 34px; padding: 0 14px; display: grid; place-items: center; border-radius: 17px; background: var(--brand); color: var(--fg-on-brand); font-weight: 500; }
.loops { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 24px; }
.spinner { width: 20px; height: 20px; border-radius: 50%; border: 2px solid color-mix(in srgb, var(--fg-brand) 28%, transparent); border-top-color: var(--fg-brand); }
.skeleton { width: 120px; display: flex; flex-direction: column; gap: 8px; }
.skeleton i { height: 10px; border-radius: 5px; background: var(--surface-3); }
.curves { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 10rem), 1fr)); gap: 10px; }
.curve { padding: 10px; border-radius: var(--radius-control); background: var(--surface-1); border: 1px solid var(--line-subtle); display: flex; flex-direction: column; gap: 6px; }
.durs { display: flex; flex-wrap: wrap; gap: 6px; }
.durs span { padding: 4px 8px; border-radius: var(--radius-inline); background: var(--surface-2); font-family: var(--family-code); font-size: var(--size-12); }

/* States */
.states th[scope="row"] { font-weight: 500; white-space: nowrap; }
.sbtn { display: inline-flex; align-items: center; height: var(--control-md); padding: 0 16px; border-radius: var(--radius-control); border: 1px solid var(--line-default); background: var(--surface-2); font-weight: 500; }
.sbtn.hover { background: var(--surface-3); } .sbtn.press { background: var(--surface-4); }
.sbtn.focus { outline: 2px solid var(--line-focus); outline-offset: 2px; }
.sbtn.sel { background: var(--brand-subtle); border-color: var(--line-brand); color: var(--fg-on-brand-subtle); }
.sbtn.dis { background: var(--disabled); border-color: var(--line-disabled); color: var(--fg-disabled); }
.sbtn.inv { border-color: var(--line-danger); }
.sbtn.p { background: var(--brand); border-color: transparent; color: var(--fg-on-brand); }
.sbtn.p.hover { background: var(--brand-hover); } .sbtn.p.press { background: var(--brand-pressed); }
.sbtn.p.dis { background: var(--disabled); color: var(--fg-disabled); }

/* Rules */
.rules { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.rules li { border-top: 1px solid var(--line-subtle); }
.rules li:first-child { border-top: 0; }
.rules details > summary { list-style: none; cursor: pointer; display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 8px; padding: 10px 4px; }
.rules details > summary::-webkit-details-marker { display: none; }
.rules summary b { font-family: var(--family-code); color: var(--fg-tertiary); font-weight: 500; }
.rules details p { padding: 0 4px 12px 44px; color: var(--fg-secondary); max-width: 80ch; }

@media (max-width: 860px) {
  .shell { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .side { position: static; }
  .side nav ol { flex-direction: row; flex-wrap: wrap; }
  .ladder { grid-template-columns: minmax(0, 1fr); }
  .ladder div { min-height: 0; }
  .depth { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .role { grid-template-columns: minmax(0, 1fr); gap: 4px; }
}
@media (max-width: 520px) { .bars { grid-template-columns: minmax(0, 1fr); gap: 4px; } .ramp { grid-template-columns: minmax(0, 1fr); } }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
/* A sidebar specimen fills its stage instead of the screen. */
.sbstage { height: 480px; border-radius: var(--radius-panel); overflow: hidden; box-shadow: inset 0 0 0 1px var(--line-default); }
.sbgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr)); gap: 16px; }
.sbgrid > div { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.cbgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 160px), 1fr)); gap: 16px; }
.cbgrid > div, .cbsurf > div { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.cbsurf { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); border-radius: var(--radius-card); overflow: hidden; border: 1px solid var(--line-default); }
.cbsurf > div { padding: 16px; }
.bsurf { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-radius: var(--radius-card); overflow: hidden; border: 1px solid var(--line-default); }
.bsurf > div { padding: 14px 10px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; min-width: 0; }
.brow { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.kctx { font-size: var(--size-14); line-height: var(--leading-14); color: var(--fg-secondary); }
.kmenu { display: inline-flex; align-items: center; gap: 16px; padding: 6px 8px; border-radius: var(--radius-control); background: var(--surface-4); font-size: var(--size-13); }
.ktone { color: var(--fg-secondary); }
.kdef { color: var(--fg-default); }
.cgrid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.cstate { display: flex; flex-direction: column; gap: 8px; }
.cone { max-width: 360px; }
.tcode { font-family: var(--family-code); font-size: var(--size-12); line-height: var(--leading-12); background: none; border: 0; padding: 0; color: var(--fg-default); }
.tnarrow { width: 320px; max-width: 100%; }
.segsizes { display: flex; flex-direction: column; gap: 12px; }
.fsize { flex-wrap: nowrap; max-width: 480px; }
.fsize > div { flex: 1; }
.fform { display: flex; flex-direction: column; gap: 16px; max-width: 480px; }
.segl { width: 24px; }
.cstate > [role="radiogroup"] { align-self: flex-start; }
.bcrows { display: flex; flex-direction: column; gap: 12px; }
.bcrows .cstate { padding: 16px; border-radius: var(--radius-card); background: var(--surface-1); }
.bcsurf { gap: 0; border-radius: var(--radius-card); overflow: hidden; border: 1px solid var(--line-default); }
.bcsurf > div { display: flex; align-items: center; gap: 16px; padding: 12px 16px; }
.bcsurf > div > .meta { width: 120px; flex: none; }
.bcsurf > div > nav { flex: 1; }
.bctitle { font-family: var(--family-display); font-size: var(--size-24); line-height: var(--leading-24); font-weight: 600; }
.bcnarrow { width: 280px; display: flex; flex-direction: column; gap: 8px; padding: 16px; border-radius: var(--radius-card); background: var(--surface-1); }
.cpad { margin-top: 8px; }
/* Cards fill their cell; a control such as a Segmented control keeps its own width. */
.bsurf > div > a, .bsurf > div > div:not([role="radiogroup"]) { align-self: stretch; }
.tgrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.tgrid .cstate { padding: 16px; border-radius: var(--radius-card); background: var(--surface-1); min-height: 140px; }
.tstage { display: flex; flex-direction: column-reverse; align-items: center; justify-content: flex-end; flex: 1; gap: var(--anchor-gap); }
.tstage[data-side="bottom"] { flex-direction: column; justify-content: flex-start; }
.tstage[data-side="right"] { flex-direction: row; align-items: center; justify-content: flex-start; }
.tstage > [role="tooltip"] { position: relative; flex: none; }
.tkinds { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.tkinds .cstate > div { max-width: 360px; }
.tdecks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; align-items: end; }
.tdecks .cstate, .tkinds .cstate { padding: 16px; border-radius: var(--radius-card); background: var(--surface-1); }
.tdeck { position: relative; height: 44px; margin-top: 24px; max-width: 360px; }
.tdeck > div { position: absolute; inset: 0; transform-origin: 50% 0; transform: translateY(calc(var(--i) * -12px)) scale(calc(1 - var(--i) * 0.05)); }
.tdeck > div > div { height: 44px; }
.tdeck > div:not(:last-child) > div > div { opacity: 0; }
.bsurf.tsurf { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.mpanel { min-height: 460px; }
.mstage { position: relative; display: flex; flex-direction: column; align-items: flex-start; }
.mstage [role="menu"] { position: relative; }
.mone [role="menu"] { margin-top: 6px; }
.topen { display: flex; flex-direction: column; gap: 8px; max-width: 360px; }
@media (max-width: 1100px) { .tkinds, .tdecks { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 860px) { .bsurf.tsurf { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 1100px) { .cgrid, .tgrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 860px) { .bsurf { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
}
/* Held-still states for the component specimens */
${forcedCss}
</style>

<div class="shell">
  <aside class="side">
    <div class="brand"><span class="mark"></span>Design System</div>
    <nav aria-label="Sections"><ol>${nav.map(([id, l]) => `<li><a href="#${id}" class="focus-ring">${l}</a></li>`).join("")}</ol></nav>
    <div class="switches">
      <p class="eyebrow">View</p>
      ${viewSwitch("Canvas", "theme", [["", "Black"], ["violet-tint", "Violet tint"]], "")}
      ${viewSwitch("Shadows", "depth", [["", "Off"], ["shadow", "On"]], "shadow")}
      ${viewSwitch("Motion", "motion", [["", "Full"], ["reduce", "Reduced"]], "")}
    </div>
  </aside>

  <main>
    <section id="overview">
      <div class="hero">
        <p class="eyebrow">Library</p>
        <h1 class="text-title-md">Design System</h1>
        <p class="note text-body-md">Dark product UI for web, mobile web, desktop and native apps. Near-black canvas, Iris violet accent. Everything on this page is generated from the code, so it always matches what ships.</p>
      </div>
      <div class="health">${health.map(([ok, t]) => `<span><svg class="icon icon-sm ${ok ? "ok" : "bad"}" data-i="${ok ? "circle-check" : "triangle-alert"}"></svg>${esc(t)}</span>`).join("")}<span class="meta">${esc(commit)}${dirty ? " + uncommitted" : ""} · ${built}</span></div>
      <div class="tiles">
        <a class="tile focus-ring" href="#colour"><b>Colour</b><span>5 surfaces · ${intents.length} intents · ${Object.keys(ramps).length} ramps</span></a>
        <a class="tile focus-ring" href="#type"><b>Type</b><span>${roles.length} roles · ${sizes.length} sizes</span></a>
        <a class="tile focus-ring" href="#layout"><b>Layout</b><span>4 spacing roles · ${containers.length} widths</span></a>
        <a class="tile focus-ring" href="#icons"><b>Icons</b><span>Sized from text · ${iconSizes.length} standalone sizes</span></a>
        <a class="tile focus-ring" href="#motion"><b>Motion</b><span>${Object.keys(motion.roles).length - 1} roles · ${Object.keys(motion.duration).length} durations</span></a>
        <a class="tile focus-ring" href="#button"><b>Button</b><span>${buttonVariants.length} variants · ${buttonStates.length} states · 3 sizes</span></a>
        <a class="tile focus-ring" href="#kbd"><b>Kbd</b><span>${kbdShortcuts.length} shortcuts · Mac and others · no motion</span></a>
        <a class="tile focus-ring" href="#card"><b>Card</b><span>Plain or a link · 4 states · see-through fill</span></a>
        <a class="tile focus-ring" href="#breadcrumb"><b>Breadcrumb</b><span>From data · narrow shows the parent · colour only</span></a>
        <a class="tile focus-ring" href="#table"><b>Table</b><span>For reading · framed · named (rule 19)</span></a>
        <a class="tile focus-ring" href="#segmented"><b>Segmented control</b><span>Base UI radio group · sliding pill · 3 sizes</span></a>
        <a class="tile focus-ring" href="#field"><b>Text field</b><span>Base UI Field · label, hint, errors · 3 sizes</span></a>
        <a class="tile focus-ring" href="#tooltip"><b>Tooltip</b><span>Base UI · flips at the edge · ${motion.timing.tooltipShow}ms wait</span></a>
        <a class="tile focus-ring" href="#toast"><b>Toast</b><span>A deck · stays by what it holds · swipe away</span></a>
        <a class="tile focus-ring" href="#menu"><b>Menu</b><span>shadcn's names, tested · submenus · press to choose</span></a>
        <a class="tile focus-ring" href="#sheet"><b>Sheet</b><span>Flush · a bottom sheet on phones · drag to close</span></a>
        <a class="tile focus-ring" href="#code"><b>Code block</b><span>Coloured on the server · peek · copy · package managers</span></a>
        <a class="tile focus-ring" href="#sidebar"><b>Sidebar</b><span>shadcn's names · the fill travels · a rail by choice</span></a>
        <a class="tile focus-ring" href="#rules"><b>Rules</b><span>${rules.length} rules, all checked</span></a>
      </div>
      <div class="spec"><h3>Components</h3><p class="note">${components.map((c) => `<code>${esc(c)}</code>`).join(" ")} are built. Each new component appears here with every state.</p></div>
    </section>

    <section id="colour">
      <h2>Colour</h2>
      <div class="spec"><h3>Surfaces</h3><div class="ladder" id="ladder">${["recess", 0, 1, 2, 3, 4].map((n) => `<div style="background:var(--surface-${n})"><b>surface-${n}</b><span>${surfaceUse[n]}</span><span class="meta" data-hex="${n}"></span></div>`).join("")}</div></div>
      <div class="spec"><h3>Text on surfaces</h3><div class="scroll"><table><thead><tr><th></th>${[0, 1, 2, 3, 4].map((n) => `<th>surface-${n}</th>`).join("")}</tr></thead><tbody>${fgTokens.map(([t, min]) => `<tr><th scope="row" class="meta">${t}</th>${[0, 1, 2, 3, 4].map((n) => `<td style="background:var(--surface-${n})"><div class="cell" data-ratio="${t === "fg-tertiary" && n === 4 ? 3 : min}" style="color:var(--${t})"><span class="aa">Aa</span><span class="meta"></span></div></td>`).join("")}</tr>`).join("")}</tbody></table></div></div>
      <div class="spec"><h3>Fills</h3><div class="scroll"><table><thead><tr><th></th>${["Rest", "Hover", "Pressed", "Subtle", "Subtle hover", "Subtle pressed"].map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${intents.map((i) => `<tr><th scope="row" class="meta">${i}</th>${["", "-hover", "-pressed"].map((s) => `<td><div class="cell" data-ratio="4.5" data-chip><span class="chip" style="background:var(--${i}${s});color:var(--fg-on-${i})">${i === "brand" ? "Save" : "Label"}</span><span class="meta"></span></div></td>`).join("")}${["-subtle", "-subtle-hover", "-subtle-pressed"].map((s) => `<td><div class="cell" data-ratio="4.5" data-chip><span class="chip" style="background:var(--${i}${s});color:var(--fg-on-${i}-subtle)">Label</span><span class="meta"></span></div></td>`).join("")}</tr>`).join("")}<tr><th scope="row" class="meta">lift</th>${["", "-hover", "-pressed"].map((s) => `<td><div class="cell" data-ratio="7" data-chip><span class="chip" style="background:var(--lift${s});color:var(--fg-default)">Cancel</span><span class="meta"></span></div></td>`).join("")}<td colspan="3"><span class="meta">translucent: one step above any surface</span></td></tr></tbody></table></div></div>
      <div class="spec"><h3>Lines</h3><div class="lines">${lineTokens.map((t) => `<div class="lineswatch" data-line="${t}" style="border:${t === "line-focus" ? 2 : 1}px solid var(--${t})"><span class="meta" style="color:var(--fg-secondary)">${t}</span><span class="meta" data-r></span></div>`).join("")}</div></div>
      <div class="spec"><h3>Depth</h3><p class="note">Lightness first. The library shows the shadow channel on; switch Shadows off to see lightness alone.</p><div class="depth">${[1, 2, 3, 4].map((n) => `<div style="background:var(--surface-${n});box-shadow:var(--depth-${n})">level ${n}</div>`).join("")}</div></div>
      <div class="spec"><h3>Ramps</h3><div class="ramps">${Object.entries(ramps).map(([name, steps]) => `<div class="ramp"><span>${name}</span><div class="swatches">${steps.map(([k, v]) => `<i title="${name}-${k} ${v}" style="background:var(--${name}-${k})"></i>`).join("")}</div></div>`).join("")}</div></div>
    </section>

    <section id="type">
      <h2>Type</h2>
      <div class="spec"><h3>Roles</h3><div class="panel roles">${roles.map((r) => `<div class="role"><span class="meta">${r.name}</span><span class="${r.name}">${esc(roleSample(r.name))}</span><span class="meta">${r.size}/${r.leading} · ${r.weight} · ${r.family}</span></div>`).join("")}</div></div>
      <div class="spec"><h3>Sizes, for product UI</h3><div class="panel sizes">${sizes.map((s) => `<span style="font-size:${s.n}px;line-height:${s.leading}px">${s.n}</span>`).join("")}</div></div>
      ${Object.keys(smallScreenDisplay).length ? `<p class="note">Display roles step down one size below 640px.</p>` : ""}
    </section>

    <section id="layout">
      <h2>Layout</h2>
      <div class="spec"><h3>Spacing roles</h3><div class="scroll"><table><thead><tr><th>Role</th>${spaceRoles[0].steps.map(([l]) => `<th>${l}</th>`).join("")}<th></th></tr></thead><tbody>${spaceRoles.map(({ r, steps }) => `<tr><th scope="row" class="meta">${r === "gutter" ? "px-gutter" : `gap-${r}`}</th>${steps.map(([, v]) => `<td class="meta">${v}</td>`).join("")}<td><span class="bar" style="display:block;width:${steps[steps.length - 1][1] * 3}px"></span></td></tr>`).join("")}</tbody></table></div></div>
      <div class="spec"><h3>Control heights</h3><div class="panel boxes">${controls.map((c) => `<div class="box"><i style="width:${c.h * 2.4}px;height:${c.h}px;border-radius:var(--radius-control)"></i><span class="meta">h-control-${c.s} · ${c.h}</span></div>`).join("")}</div></div>
      <div class="spec"><h3>Radius</h3><div class="panel boxes">${radii.map((r) => `<div class="box"><i style="width:64px;height:48px;border-radius:var(--radius-${r.name})"></i><span class="meta">rounded-${r.name} · ${r.v}</span></div>`).join("")}<div class="box"><i style="width:64px;height:48px;border-radius:9999px"></i><span class="meta">rounded-full</span></div></div></div>
      <div class="spec"><h3>Widths and regions</h3><div class="panel bars">${containers.map((c) => `<span class="meta">${["sidebar", "rail", "inspector"].includes(c.name) ? "w" : "max-w"}-${c.name} · ${c.v}</span><span class="bar" style="width:min(100%, ${c.v / 2}px)"></span>`).join("")}${regionsH.map((r) => `<span class="meta">h-${r.name} · ${r.v}</span><span class="bar" style="width:${r.v / 2}px"></span>`).join("")}</div><p class="note">Drawn at half size.</p></div>
      <div class="spec"><h3>Layers</h3><div class="panel boxes">${layers.map((l) => `<span class="meta">z-${l.name} · ${esc(l.v)}</span>`).join("")}</div></div>
    </section>

    <section id="icons">
      <h2>Icons</h2>
      <div class="spec"><h3>Beside text, sized from the line</h3><div class="panel roles">${["text-caption", "text-body-sm", "text-body-md", "text-heading-md", "text-title-sm"].map((r) => `<div class="role"><span class="meta">${r}</span><span class="with-icon ${r}"><svg class="icon" data-i="bell"></svg><span>Notifications</span></span><span class="meta" data-isize></span></div>`).join("")}</div></div>
      <div class="spec"><h3>On their own</h3><div class="panel boxes">${iconSizes.map((s) => `<div class="box" style="align-items:center"><svg class="icon icon-${s.s}" data-i="settings"></svg><span class="meta">${s.s} · ${s.v}</span></div>`).join("")}</div></div>
      <div class="spec"><h3>The set</h3><div class="iset">${iconNames.map((n) => `<div><svg class="icon icon-lg" data-i="${n}"></svg><small>${n}</small></div>`).join("")}</div></div>
    </section>

    <section id="motion">
      <h2>Motion</h2>
      <div class="spec"><h3>Roles</h3><div class="mroles">
        <div class="mrole"><header><b>press</b><span class="meta">hold it</span></header><div class="stage" style="display:grid;place-items:center"><button type="button" class="btn primary focus-ring" id="m-press">Continue</button></div></div>
        <div class="mrole"><header><b>reveal</b><span class="meta">menus, popovers</span></header><div class="stage"><button type="button" class="btn act focus-ring" id="m-reveal">Options</button><div class="pop" id="m-pop" hidden><span>Rename</span><span>Duplicate</span><span style="color:var(--fg-danger)">Delete</span></div></div></div>
        <div class="mrole"><header><b>overlay</b><span class="meta">dialogs</span></header><div class="stage"><button type="button" class="btn act focus-ring" id="m-overlay">Open dialog</button><div class="scrim" id="m-scrim" hidden></div><div class="dialog" id="m-dialog" hidden><b>Delete project?</b><span class="meta" style="white-space:normal">This can't be undone.</span></div></div></div>
        <div class="mrole"><header><b>sheet</b><span class="meta">drawers, panels</span></header><div class="stage"><button type="button" class="btn act focus-ring" id="m-sheet">Open panel</button><div class="panelx" id="m-panel" hidden><b>Invoice 2041</b></div></div></div>
        <div class="mrole"><header><b>layout</b><span class="meta">size, position</span></header><div class="stage"><button type="button" class="btn act focus-ring" id="m-layout">Move</button><div class="lane" id="m-lane"><div class="dot" id="m-dot">Draft</div></div></div></div>
        <div class="mrole"><header><b>notify</b><span class="meta">toasts</span></header><div class="stage"><button type="button" class="btn act focus-ring" id="m-notify">Send</button><div class="toasts" id="m-toasts"></div></div></div>
        <div class="mrole"><header><b>state · loop</b><span class="meta">CSS</span></header><div class="stage"><div class="loops"><span class="spinner animate-spin"></span><div class="skeleton animate-pulse"><i></i><i style="width:80%"></i><i style="width:60%"></i></div></div></div></div>
      </div></div>
      <div class="spec"><h3>Durations</h3><div class="durs">${Object.entries(motion.duration).map(([k]) => `<span>${k}</span>`).join("")}</div></div>
      <div class="spec"><h3>Curves</h3><div class="curves">${Object.entries(motion.ease).map(([k, p]) => `<div class="curve"><span class="meta">ease-${k.replace("inOut", "in-out")}</span><svg viewBox="0 0 120 80" aria-hidden="true"><rect x="8" y="8" width="104" height="64" fill="none" stroke="var(--line-subtle)"/><path d="M8,72 C${8 + p[0] * 104},${72 - p[1] * 64} ${8 + p[2] * 104},${72 - p[3] * 64} 112,8" fill="none" stroke="var(--fg-brand)" stroke-width="2"/></svg></div>`).join("")}</div></div>
    </section>

    <section id="states">
      <h2>States</h2>
      <p class="note">Every component uses these states, set by the attribute that already describes them. Components appear here as they are built, each with every state.</p>
      <div class="scroll"><table class="states"><thead><tr><th></th>${["Rest", "Hover", "Pressed", "Focus", "Selected", "Invalid", "Disabled"].map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>
        <tr><th scope="row">Neutral</th>${["", "hover", "press", "focus", "sel", "inv", "dis"].map((c) => `<td><span class="sbtn ${c}">Cancel</span></td>`).join("")}</tr>
        <tr><th scope="row">Primary</th>${["", "hover", "press", "focus", "", "", "dis"].map((c, i) => `<td>${i === 4 || i === 5 ? `<span class="meta">n/a</span>` : `<span class="sbtn p ${c}">Save</span>`}</td>`).join("")}</tr>
      </tbody></table></div>
    </section>

    <section id="button">
      <h2>Button</h2>
      <p class="note">Rendered from <code>components/ui/button.tsx</code> with the production stylesheet, so this is exactly what ships. Secondary is the default; one primary per view.</p>
      <div class="spec"><h3>Every state</h3><div class="scroll"><table><thead><tr><th></th>${buttonStates.map(([n]) => `<th>${n}</th>`).join("")}</tr></thead><tbody>${buttonGrid}</tbody></table></div></div>
      <div class="spec"><h3>Sizes</h3><div class="scroll"><table><thead><tr><th>Size</th><th>Button</th><th>Icon only</th><th>Height</th></tr></thead><tbody>${buttonSizes}</tbody></table></div></div>
      <div class="spec"><h3>With icons</h3><div class="panel brow">${buttonIcons}</div></div>
      <div class="spec" id="button-group"><h3>Button group</h3><p class="note">Rendered from <code>components/ui/button-group.tsx</code>: joined into one control, with a quiet line at each join. Its parts press with colour only.</p><div class="panel brow">${buttonGroups}</div></div>
      <div class="spec"><h3>On every surface</h3><p class="note">Secondary and ghost use lift, so they always sit just above their background, the recess included.</p><div class="bsurf">${buttonSurfaces}</div></div>
    </section>

    <section id="kbd">
      <h2>Kbd</h2>
      <p class="note">Rendered from <code>components/ui/kbd.tsx</code>. A quiet fill whose text takes the colour around it; it never moves. Shortcuts show what each computer calls its keys.</p>
      <div class="spec"><h3>On each computer</h3><div class="scroll"><table><thead><tr><th>keys</th><th>Mac</th><th>Windows and Linux</th></tr></thead><tbody>${kbdPlatforms}</tbody></table></div></div>
      <div class="spec"><h3>In place</h3><div class="panel brow">${kbdInPlace}</div></div>
      <div class="spec"><h3>On every surface</h3><p class="note">Secondary text and default text on the key's fill, on every level.</p><div class="bsurf">${kbdSurfaces}</div></div>
    </section>

    <section id="card">
      <h2>Card</h2>
      <p class="note">Rendered from <code>components/ui/card.tsx</code>. A see-through lift fill, one step above any surface. With <code>href</code> the whole card is a link; only its colour changes.</p>
      <div class="spec"><h3>As a link, every state</h3><div class="cgrid">${cardStates}</div></div>
      <div class="spec"><h3>A grid of links</h3><div class="cgrid">${cardRelated}</div></div>
      <div class="spec"><h3>With actions</h3><p class="note">A card with buttons is a plain card; the buttons still step above its fill.</p><div class="cone">${cardActions}</div></div>
      <div class="spec"><h3>On every surface</h3><div class="bsurf">${cardSurfaces}</div></div>
    </section>

    <section id="breadcrumb">
      <h2>Breadcrumb</h2>
      <p class="note">Rendered from <code>components/ui/breadcrumb.tsx</code>. Links in tertiary text, the current page in secondary, slash separators hidden from screen readers.</p>
      <div class="spec"><h3>Above a title, link states held still</h3><div class="bcrows">${crumbStates}</div></div>
      <div class="spec"><h3>A long trail</h3><p class="note">Wraps for now. Once the Menu exists, the middle folds into "…".</p><div class="panel">${crumbs(longTrail)}</div></div>
      <div class="spec"><h3>In a narrow container</h3><p class="note">Under 448px wide it becomes one link back to the parent.</p><div class="bcnarrow">${crumbs(shortTrail)}<span class="bctitle">Button</span></div></div>
      <div class="spec"><h3>On surfaces 0 to 3</h3><p class="note">Recess to surface 3. Not on surface 4, where tertiary text drops below 4.5:1.</p><div class="bcrows bcsurf">${crumbSurfaces}</div></div>
    </section>

    <section id="table">
      <h2>Table</h2>
      <p class="note">Rendered from <code>components/ui/table.tsx</code>: the component page's own tables. A hairline frame, the header on a faint band, no row hover.</p>
      <div class="spec"><h3>API</h3>${apiTable}</div>
      <div class="spec"><h3>Keyboard, with a visible caption</h3>${keysTable}</div>
      <div class="spec"><h3>Row headers</h3><p class="note">A header cell at the start of a body row labels its row.</p>${contrastTable}</div>
      <div class="spec"><h3>In a narrow space</h3><p class="note">It never squeezes below 480px; here, at 320px, it scrolls sideways inside its frame.</p><div class="tnarrow">${apiTable}</div></div>
      <div class="spec"><h3>Stacked in a narrow space</h3><p class="note">With <code>stack="form"</code>, at 320px: each row a block in the same frame, the row's header leading, facts beside their column's name, the description below.</p><div class="tnarrow">${stackedTable}</div></div>
    </section>

    <section id="segmented">
      <h2>Segmented control</h2>
      <p class="note">Rendered from <code>components/ui/segmented-control.tsx</code>, held still. In the app Base UI's RadioGroup does its keys; the pill travels on the layout role, and with reduced motion it jumps.</p>
      <div class="spec"><h3>Sizes, beside a button</h3><div class="panel segsizes">${segSizes}</div></div>
      <div class="spec"><h3>Forms and states</h3><div class="cgrid">${segForms}</div></div>
      <div class="spec"><h3>In a toolbar</h3><p class="note">Inside a toolbar, whose own surface already holds it, <code>plain</code> drops the track: a grey track on a grey bar is one box too many.</p><div class="cgrid">${segToolbar}</div></div>
      <div class="spec"><h3>On every surface</h3><div class="bsurf">${segSurfaces}</div></div>
    </section>

    <section id="field">
      <h2>Text field</h2>
      <p class="note">Input in a Field, rendered from <code>components/ui/input.tsx</code> and <code>components/ui/field.tsx</code> and held still. In the app Base UI's Field does the labelling and the checks: a field checks itself on leaving, then as it's typed in; an error's space opens, then the message slides in from the field and fades in (the message role).</p>
      <div class="spec"><h3>States</h3><div class="cgrid">${fieldStates}</div></div>
      <div class="spec"><h3>Sizes, beside a button</h3><div class="panel segsizes">${fieldSizes}</div></div>
      <div class="spec"><h3>What sits inside it</h3><div class="cgrid">${fieldInside}</div></div>
      <div class="spec"><h3>A form: label, hint, error and an optional field</h3><div class="panel fform">${fieldWhole}</div></div>
    </section>

    <section id="tooltip">
      <h2>Tooltip</h2>
      <p class="note">Rendered from <code>components/ui/tooltip.tsx</code> with <code>TooltipPreview</code>, held open beside its trigger. In the app Base UI's Tooltip does its behaviour: it shows after the wait, placed against its trigger and flipping when there's no room, and rises from its trigger on the reveal role.</p>
      <div class="spec"><h3>Forms and sides</h3><div class="tgrid">${tipForms}</div></div>
      <div class="spec"><h3>On every surface</h3><div class="bsurf">${tipSurfaces}</div></div>
      <div class="spec"><h3>Timing, from the code</h3>${tipTiming}</div>
    </section>

    <section id="toast">
      <h2>Toast</h2>
      <p class="note">Rendered from <code>components/ui/toast.tsx</code> with <code>ToastPreview</code>, held still. In the app, <code>toast()</code> sends them to Base UI's Toast, which keeps the list and the timers; the stack sits at the bottom right, where they arrive on the notify role and make room on the layout role.</p>
      <div class="spec"><h3>Kinds</h3><div class="tkinds">${toastKinds}</div></div>
      <div class="spec"><h3>The deck, and opened on hover or focus</h3><div class="tdecks"><div class="cstate"><span class="meta">Deck</span>${toastDeck}</div><div class="cstate"><span class="meta">Opened</span>${toastOpen}</div></div></div>
      <div class="spec"><h3>On every surface</h3><div class="bsurf tsurf">${toastSurfaces}</div></div>
      <div class="spec"><h3>Timing, from the code</h3>${toastTiming}</div>
    </section>

    <section id="menu">
      <h2>Menu</h2>
      <p class="note">Rendered from <code>components/ui/dropdown-menu.tsx</code> and held open. In the app Base UI does its behaviour; it opens at its trigger's edge, grows out of the trigger on the reveal role, and closes the moment an item is chosen.</p>
      <div class="spec"><h3>Open, with its submenu</h3><div class="panel mpanel">${menuOpen}</div></div>
      <div class="spec"><h3>Item states</h3><div class="cgrid">${menuStates}</div></div>
      <div class="spec"><h3>Timing, from the code</h3>${menuTiming}</div>
    </section>

    <section id="sheet">
      <h2>Sheet</h2>
      <p class="note">Rendered from <code>components/ui/sheet.tsx</code> and held open inside a stage. In the app it's a modal dialog over the whole page: it slides in from its edge on the sheet role while the scrim fades in. On phones it's always a bottom sheet with a handle, dragged down to close.</p>
      <div class="spec"><h3>From the right, the default (md, 480)</h3>${sheetRight}</div>
      <div class="spec"><h3>From the bottom</h3>${sheetBottom}</div>
      <div class="spec"><h3>Timing, from the code</h3>${sheetTiming}</div>
    </section>

    <section id="steps">
      <h2>Steps</h2>
      <p class="note">Rendered from <code>components/ui/steps.tsx</code>: numbered steps to follow in order. Numbers come from the order, in a 24px circle as tall as the title's line. Still: it never moves.</p>
      <div class="spec"><h3>From 448px wide: numbers beside the titles</h3>${stepsWide}</div>
      <div class="spec"><h3>Narrower: each number above its title</h3><p class="note">At 320px, so the whole step keeps the list's edge.</p><div class="tnarrow">${stepsWide}</div></div>
    </section>

    <section id="code">
      <h2>Code block</h2>
      <p class="note">Rendered from <code>components/ui/code-block.tsx</code>, <code>install-command.tsx</code>, <code>command-line.tsx</code> and <code>code.tsx</code>: Shiki colours the code on the server with the system's syntax tokens, and a see-through lift card holds it. Long code peeks twelve lines; copy turns to a tick for ${motion.timing.copied / 1000}s.</p>
      <div class="spec"><h3>A file, with a highlighted line</h3>${codeUsage}</div>
      <div class="spec"><h3>Long code peeks, with line numbers</h3>${codeLong}</div>
      <div class="spec"><h3>A change, with line numbers</h3>${codeDiff}</div>
      <div class="spec"><h3>Install command, per package manager</h3>${codeInstall}</div>
      <div class="spec"><h3>Command line</h3><p class="note">The command in a 32px box, a word before it, copy after. Given <code>commands</code>, it follows the package manager chosen on any install command.</p>${codeLine}</div>
      <div class="spec"><h3>Copy</h3><div class="cbgrid">${copyStates}</div></div>
      <div class="spec"><h3>Inside a sentence</h3>${codeInline}</div>
      <div class="spec"><h3>On every surface</h3><div class="cbsurf">${codeSurfaces}</div></div>
      <div class="spec"><h3>Timing, from the code</h3>${codeTiming}</div>
    </section>

    <section id="sidebar">
      <h2>Sidebar</h2>
      <p class="note">Rendered from <code>components/ui/sidebar.tsx</code>, each in a stage of its own height. In an app it fills the screen beside the content; Ctrl B folds it to the rail, and on phones it opens as a bottom sheet.</p>
      <div class="spec"><h3>Expanded, the default (240)</h3>${sidebarOpen}</div>
      <div class="spec"><h3>A place's pages, one of them current</h3>${sidebarSub}</div>
      <div class="spec"><h3>Collapsed to the rail (64): the fill sits on the place of the current page</h3>${sidebarRail}</div>
      <div class="spec"><h3>Without icons, with the page's sections (the component page)</h3>${sidebarDocs}</div>
      <div class="spec"><h3>Item states</h3><div class="sbgrid">${sidebarStates}</div></div>
      <div class="spec"><h3>Timing, from the code</h3>${sidebarTiming}</div>
    </section>

    <section id="rules">
      <h2>Rules</h2>
      <p class="note">Enforced by <code>npm run rules:check</code>. Open one for the detail.</p>
      <ol class="rules">${rules.map((r) => `<li><details><summary class="focus-ring"><b>${r.n}</b><span>${code(r.title)}</span></summary><p>${code(r.text)}</p></details></li>`).join("")}</ol>
    </section>
  </main>
</div>

<script>${motionBundle}</script>
<script>
(() => {
  const ICONS = ${JSON.stringify(icons)};
  const MOTION = ${JSON.stringify(motion)};
  const M = window.Motion;
  const root = document.documentElement;
  // The library shows the shadow channel on; each product chooses for itself.
  root.dataset.depth = "shadow";

  // Icons: Lucide's own drawings, drawn through the system's icon utility.
  document.querySelectorAll("svg[data-i]").forEach((s) => {
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor"); s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
    s.innerHTML = (ICONS[s.dataset.i] || []).map(([t, a]) => "<" + t + " " + Object.entries(a).map(([k, v]) => k + '="' + v + '"').join(" ") + "/>").join("");
  });

  // Contrast, measured live from computed colours, composited over what is beneath.
  const parse = (c) => { const n = (c.match(/-?[\\d.]+(?:e-?\\d+)?/g) || []).map(Number); return c.startsWith("color(srgb") ? [n[0] * 255, n[1] * 255, n[2] * 255, n[3] ?? 1] : [n[0], n[1], n[2], n[3] ?? 1]; };
  const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const mix = ([r, g, b, a], [R, G, B]) => [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a)];
  const ratio = (f, b) => { const [x, y] = [lum(f), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const bgOf = (el) => { const layers = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c[3] > 0) layers.push(c); if (c[3] >= 1) break; } let out = parse(getComputedStyle(document.body).backgroundColor); for (const l of layers.reverse()) out = mix(l, out); return out; };
  const hex = (rgb) => "#" + rgb.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  function measure() {
    document.querySelectorAll("[data-hex]").forEach((s) => { s.textContent = hex(bgOf(s.parentElement)); });
    document.querySelectorAll("[data-ratio]").forEach((cell) => {
      const target = cell.hasAttribute("data-chip") ? cell.querySelector(".chip") : cell;
      const bg = bgOf(target), fg = mix(parse(getComputedStyle(target).color), bg), r = ratio(fg, bg), min = +cell.dataset.ratio;
      const out = cell.querySelector(".meta"); out.textContent = r.toFixed(2) + (r < min ? " · below " + min : ""); out.classList.toggle("bad", r < min);
    });
    document.querySelectorAll("[data-line]").forEach((box) => { const bg = bgOf(box), fg = mix(parse(getComputedStyle(box).borderTopColor), bg); box.querySelector("[data-r]").textContent = ratio(fg, bg).toFixed(2) + ":1 on surface-1"; });
    document.querySelectorAll("[data-isize]").forEach((m) => { m.textContent = Math.round(m.parentElement.querySelector("svg").getBoundingClientRect().width) + "px icon"; });
  }

  // View switches: the Segmented control's markup, driven here as the component drives it in
  // React. The pill travels on the layout role and jumps with reduced motion. Each sets an attribute on <html>.
  document.querySelectorAll(".sw[data-attr]").forEach((sw) => {
    const values = JSON.parse(sw.dataset.values);
    const radios = [...sw.querySelectorAll('[role="radio"]')];
    const on = radios.find((r) => r.getAttribute("aria-checked") === "true");
    const onClass = on.className, offClass = radios.find((r) => r !== on).className;
    const pill = on.querySelector("span[aria-hidden]");
    const choose = (i) => {
      const b = radios[i];
      if (b.contains(pill)) return;
      const from = pill.getBoundingClientRect();
      radios.forEach((r) => { const it = r === b; r.setAttribute("aria-checked", String(it)); r.tabIndex = it ? 0 : -1; r.className = it ? onClass : offClass; });
      b.prepend(pill);
      const to = pill.getBoundingClientRect();
      if (!reduced()) M.animate(pill, { x: [from.left - to.left, 0], width: [from.width, to.width] }, fix(MOTION.roles.layout)).then(() => { pill.style.width = ""; });
      const attr = sw.dataset.attr;
      if (values[i]) root.dataset[attr] = values[i]; else delete root.dataset[attr];
      measure();
    };
    radios.forEach((r, i) => {
      r.addEventListener("click", () => choose(i));
      r.addEventListener("keydown", (e) => {
        const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = (i + step + radios.length) % radios.length;
        choose(next);
        radios[next].focus();
      });
    });
  });

  // Motion: the roles from lib/motion.ts, run on Motion. Reduced motion behaves as
  // MotionRoot does: transforms jump to their end, opacity still animates.
  const reduced = () => root.dataset.motion === "reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fix = (t) => { if (!t || typeof t !== "object" || Array.isArray(t)) return t; const o = {}; for (const [k, v] of Object.entries(t)) o[k] = k === "type" ? (v === "spring" ? M.spring : undefined) : fix(v); if (o.type === undefined) delete o.type; return o; };
  const split = (target) => { const { transition, ...rest } = target; return [rest, fix(transition) ?? {}]; };
  const MOVES = ["x", "y", "scale", "rotate"];
  const go = (el, kf, t) => {
    if (!reduced()) return M.animate(el, kf, t);
    const jump = {}, keep = {};
    for (const [k, v] of Object.entries(kf)) (MOVES.includes(k) ? jump : keep)[k] = v;
    if (Object.keys(jump).length) M.animate(el, jump, { duration: 0 });
    return Object.keys(keep).length ? M.animate(el, keep, t.default ?? t) : Promise.resolve();
  };
  const enter = (el, role) => { el._g = (el._g || 0) + 1; if (el.hidden) { el.hidden = false; M.animate(el, role.initial, { duration: 0 }); } const [kf, t] = split(role.animate); return go(el, kf, t); };
  const leave = async (el, role) => { const g = (el._g = (el._g || 0) + 1); const [kf, t] = split(role.exit); await go(el, kf, t); if (el._g === g) el.hidden = true; };
  const R = MOTION.roles;

  const press = document.getElementById("m-press");
  const down = () => { const [kf, t] = split(R.press.whileTap); go(press, kf, t); };
  const up = () => go(press, { scale: 1 }, fix(R.press.transition));
  press.addEventListener("pointerdown", down);
  ["pointerup", "pointerleave", "pointercancel", "blur"].forEach((e) => press.addEventListener(e, up));

  const pop = document.getElementById("m-pop"), rev = document.getElementById("m-reveal");
  rev.addEventListener("click", () => (pop.hidden || pop._closing ? (pop._closing = false, enter(pop, R.reveal)) : (pop._closing = true, leave(pop, R.reveal))));

  const scrim = document.getElementById("m-scrim"), dialog = document.getElementById("m-dialog");
  document.getElementById("m-overlay").addEventListener("click", () => { enter(scrim, R.scrim); enter(dialog, R.overlay); });
  scrim.addEventListener("click", () => { leave(scrim, R.scrim); leave(dialog, R.overlay); });
  dialog.addEventListener("click", () => { leave(scrim, R.scrim); leave(dialog, R.overlay); });

  const panel = document.getElementById("m-panel");
  document.getElementById("m-sheet").addEventListener("click", () => (panel.hidden || panel._closing ? (panel._closing = false, enter(panel, R.sheet)) : (panel._closing = true, leave(panel, R.sheet))));

  const dot = document.getElementById("m-dot"), lane = document.getElementById("m-lane");
  let right = false;
  document.getElementById("m-layout").addEventListener("click", () => { right = !right; go(dot, { x: right ? lane.clientWidth - dot.offsetWidth - 8 : 0 }, fix(R.layout)); });

  const toasts = document.getElementById("m-toasts");
  let n = 0;
  document.getElementById("m-notify").addEventListener("click", () => {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = "Invoice " + (2041 + n++) + " sent"; t.hidden = true;
    toasts.appendChild(t); enter(t, R.notify);
    setTimeout(async () => { await leave(t, R.notify); t.remove(); }, 3000);
    while (toasts.children.length > 3) toasts.firstElementChild.remove();
  });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
})();
</script>
`;

// The page's own classes live in the base layer, so a utility of the same name would quietly
// win over them (a word like "block" in any scanned file makes Tailwind generate .block).
const pageCss = html.slice(html.indexOf("/* Page: in the base layer"), html.indexOf("/* Held-still states for the component specimens */"));
// Exempt: the system's own icon utility, which the page uses on purpose, and the two loops it copies as they are.
const meant = new Set(["icon", "animate-spin", "animate-pulse"]);
const pageClasses = [...new Set([...pageCss.matchAll(/\.([a-z][\w-]*)/g)].map((m) => m[1]))].filter((name) => !meant.has(name));
const clashes = pageClasses.filter((name) => new RegExp(`(^|[}\\s,])\\.${name.replace(/[-]/g, "\\-")}(?![\\w\\\\-])[^{}]*\\{`, "m").test(builtCss));
if (clashes.length) throw new Error(`The library page's classes ${clashes.map((c) => `.${c}`).join(", ")} are also utilities in the built CSS, which would override the page's layout. Rename them.`);

const out = join(base, "public", "library.html");
writeFileSync(out, html);
console.log(`Library built: public/library.html (${(html.length / 1024).toFixed(0)} KB) from ${commit}${dirty ? " with uncommitted changes" : ""}.`);
for (const [ok, t] of health) console.log(`  ${ok ? "ok  " : "FAIL"} ${t}`);
