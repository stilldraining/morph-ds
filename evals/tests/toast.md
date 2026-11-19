You are working in a product's codebase: a TypeScript app built with React 19, Next.js 16 and Tailwind CSS v4. It uses a design system whose components are installed in `components/ui`; its reference for AI tools is at the end of this message.

## Task

Build `SaveBar`, a row of three buttons: Save, Upload and Delete.

- Save calls `save()` and, once it finishes, shows a success message "Saved".
- Upload calls `upload()`. If it fails, show an error "Couldn't upload" with the description "The file is over 50 MB." and a "Try again" action that runs the upload again.
- Delete calls `remove()` and, once it finishes, shows "Moved to bin" with an "Undo" action that calls `restore()`.

The app's root layout already has whatever the system needs for these messages. Export it as `export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> })`.

## How to answer

Write the complete file `components/save-bar.tsx`. Reply with that file in one ```tsx code block. Don't ask questions: where something is unclear, decide, and say what you decided in a one-line comment in the code. Use only what the app already has: react, next, lucide-react, motion, and the design system (`@/components/ui/...`, with `cn` from `@/lib/cn`).

## The design system's reference for AI tools

# morph-ds

> React 19 + TypeScript + Tailwind CSS v4 components for agent interfaces, installed with the system's own command, `npx morph-ds add <name>`. Dark only: a near-black canvas with a violet accent (Iris), depth from surface lightness first, with a shadow channel that can be switched on. Each component is one .tsx file you own after install.

## Install

- Install: `npx morph-ds add <name>` (the `morph-ds` package; not yet published to npm). It brings the theme, the helpers and the npm packages a component needs, each pinned to the version the system is tested with. `npx morph-ds list` shows what there is.
- Files land in your project's own folders: the `ui` and `lib` aliases in components.json, found through tsconfig's paths (`@/components/ui` and `@/lib` without one), with the components' imports of each other rewritten to match, and each component's guide (`<name>.md`) beside it. Each component starts with a comment naming its guide, with a version stamp the guide carries too; `npx morph-ds check` says when the two don't match. In a monorepo whose `ui` alias points into a workspace package, everything lands in that package, by its own components.json.
- Check: `npx morph-ds check` checks the project's own code against the rules below, in their version for product code, and fails when anything breaks one, listing each problem with its file, line, rule and fix, and the section of an installed guide that explains it. `--json` gives the same as data. The system's own installed files are left out. Run it before you finish; `npx morph-ds check src/app/page.tsx` checks just what you name.
- Setting a project up, morph-ds asks whether to add a short note to its `AGENTS.md` that tells AI coding tools to read each component's guide before using it. `--agents-md` adds it without asking (do that when you're an agent setting a project up: no one is there to answer), `--no-agents-md` leaves it out. Later installs keep the note up to date and leave the rest of the file alone. In a project with a `CLAUDE.md`, the same answer also imports `AGENTS.md` from it, since Claude Code reads only `CLAUDE.md` when there is one.
- Registry index: /r/registry.json — items at /r/{name}.json, and the catalogue of everything built or planned at /r/catalog.json. morph-ds carries the registry it was built with, so it needs no address; to install from another, name it in components.json, `"registries": { "@morph-ds": "https://<host>/r/{name}.json" }`, or pass `--registry`.
- MCP: `npx morph-ds mcp` serves the system to AI tools over MCP, read-only: `find_components` (what to use for a job, including what's planned and what to use until then, and recipes for whole screens), `get_guides` (whole, or just the sections asked for), `add_command`, `check` and `project_info`. `npx morph-ds info` says what morph-ds sees in a project.
- TypeScript or JavaScript. The components are written in TypeScript, which is recommended: the types are how mistakes get caught. A JavaScript project (`"tsx": false` in components.json, or a jsconfig.json and no tsconfig.json) gets them as .jsx and .js files, with the types taken out and everything else as written, and each guide with JavaScript examples. Requires Tailwind CSS v4, without a class prefix. Runtime deps: `clsx`, `tailwind-merge` (installed by the `cn` item).
- Interactive components are built on Base UI (`@base-ui/react`, pinned), which installs with them. Wrap the app in `<MotionRoot>` once; the theme sets `body { position: relative }`, which Base UI needs for overlays on iOS 26 Safari.
- The theme's primitives and semantic tokens (`--surface-1`, `--brand`, `--line-default`...) live in their own file, `morph-ds.css`, imported once from your stylesheet straight after Tailwind. A project that defines the same names later in its own CSS overrides the system's.

## Component guides

Each component has a guide written for AI tools: what differs from what you may remember, its rules, working examples, its props, and the system around it. Read a component's guide before using it. After an install it sits beside the component, at `components/ui/<name>.md`; it is also served at `/guides/<name>.md`.

<!-- guides:start -->
- [Breadcrumb](/guides/breadcrumb.md): Where this page sits, and the way back up: the trail above a page's title.
- [Button](/guides/button.md): Starts an action. Secondary by default; one primary per view.
- [Button group](/guides/button-group.md): Buttons that belong together, joined into one control: a split button, or a few related actions.
- [Card](/guides/card.md): A container that groups one thing: a related item, a setting, a summary. Give it an href and the whole card is a link.
- [Code](/guides/code.md): A piece of code in a sentence or a table cell.
- [Code block](/guides/code-block.md): Code people read and copy, coloured with the system's syntax tokens.
- [Command line](/guides/command-line.md): One command to paste into a terminal, on its own line, with copy.
- [Menu](/guides/dropdown-menu.md): A list of actions or choices that opens from one Button.
- [Field](/guides/field.md): A form field's label, hint and errors, wired to its control.
- [Input](/guides/input.md): One line of text: a name, an email address, a search.
- [Install command](/guides/install-command.md): The install command for every package manager, with the reader's choice remembered across the page.
- [Kbd](/guides/kbd.md): A key on the keyboard, shown in text: shortcuts in tooltips, menus, search fields and docs.
- [Segmented control](/guides/segmented-control.md): One choice out of a few, all visible at once, that takes effect immediately.
- [Sheet](/guides/sheet.md): A panel that slides in from the edge of the screen for a task that needs room.
- [Sidebar](/guides/sidebar.md): The app's main navigation: its places in groups, the current one marked, folding to a rail of icons.
- [Steps](/guides/steps.md): Numbered steps to follow in order: setting something up, installing, connecting a service.
- [Table](/guides/table.md): Rows of facts to read across: props, keys, measurements, comparisons.
- [Toast](/guides/toast.md): A short message that arrives on its own, says what just happened, and leaves.
- [Tooltip](/guides/tooltip.md): A short label for a control, shown on hover or keyboard focus: what it does, and its shortcut.
<!-- guides:end -->

## Foundations

### Color and depth

Two tiers. Primitives (`--neutral-*`, `--violet-*`, `--green-*`, `--yellow-*`, `--red-*`, `--white`, `--ink`) are raw ramps and never appear in components; they are not Tailwind utilities, and Tailwind's own palette (`bg-violet-500`) is not used. Semantic tokens only alias primitives and are named role, then intent, then emphasis or state.

**Surfaces**: the elevation ladder, `bg-surface-N`. The closer to the user, the lighter. The canvas is near-black, not pure black.

| Level | Use | Near-black |
| --- | --- | --- |
| recess | Quietened content on the canvas (see below) | `#060607` |
| 0 | App canvas | `#0b0b0d` |
| 1 | Cards and panels | `#111113` |
| 2 | Inputs, controls | `#18181a` |
| 3 | Dialogs and drawers; hover of a level-2 control | `#1f1f21` |
| 4 | Popovers, menus, tooltips; press of a level-2 control | `#262628` |
| 5 | Level 4 plus the focus ring (same shade) | `#262628` |

- Each step is 3 OKLab points. Hover lifts a control one level, press two.
- **Controls never step darker** than what they sit on. Neutral controls (secondary and ghost buttons) use the lift fills, so they always sit just above whatever surface is beneath.
- **Content may recess one step** below its parent to quieten it: a de-emphasised sidebar, a code well, an archived section, a footer. Inside a card that is `bg-surface-0`; on the canvas it is `bg-surface-recess` (`#060607`). One step only, never for controls.

**Lift**: `bg-lift`, `bg-lift-hover`, `bg-lift-pressed`. Translucent light at 4%, 7% and 10%: one step above any surface, the recess included. Text on lift uses `text-fg-default` (at least 9.8:1) or `text-fg-secondary`.
- Optional violet tint: `data-theme="violet-tint"` on `<html>` or any subtree. Faintly violet surfaces at the same lightness. Same class names, same steps.

**The accent**: Iris, a violet. Primary buttons are a deep violet fill (`#6846f1`) with white text; hover is only slightly brighter so the text keeps its contrast. No glow.

**Text and icons**: `text-fg-*`.

| Token | Use |
| --- | --- |
| `fg-default` | Body and headings, `#eeeef1` (a touch below white). At least 12.9:1 on every surface. |
| `fg-secondary` | Labels, supporting text. At least 6.6:1, clearly quieter than `fg-default`. |
| `fg-tertiary` | Placeholders, metadata, large text. At least 4.7:1 on levels 0 to 3, 4.3:1 on level 4. |
| `fg-disabled` | Disabled text. At least 3:1, perceivable but clearly off. |
| `fg-brand`, `fg-positive`, `fg-warning`, `fg-danger` | Colored text on a surface. At least 6.9:1 on levels 0 to 3. |
| `fg-on-{intent}` | Text on a solid fill (`bg-brand` with `text-fg-on-brand`). |
| `fg-on-{intent}-subtle` | Text on a subtle fill (`bg-danger-subtle` with `text-fg-on-danger-subtle`). |
| `fg-on-brand-disabled`, `fg-on-danger-disabled` | A disabled part's label in a joined Button group, on the group's own fill. At least 3:1. |

**Fills**: `bg-{intent}`, intents `brand`, `positive`, `warning`, `danger`.

- Solid: `bg-brand`, `hover:bg-brand-hover` (slightly lighter), `active:bg-brand-pressed` (darker).
- Subtle: `bg-brand-subtle`, `-subtle-hover`, `-subtle-pressed`. These are translucent tints, so they read correctly on whatever surface is under them.
- `bg-disabled` for disabled controls; `bg-scrim` behind dialogs.
- Text on a fill always uses its "on" pair. Never put `fg-brand` on `bg-brand-subtle`.

**Lines**: `border-line-*`, `divide-line-*`, `outline-line-*`.

**Syntax**: `--code-fg`, `--code-keyword`, `--code-string`, `--code-function`, `--code-constant`, `--code-comment`, `--code-punctuation`, `--code-parameter`. CSS variables, not utilities: only the code block's `code-body` utility uses them, by mapping Shiki's theme variables onto them. Restrained: violet keywords, green strings, yellow constants, the rest neutral; each at least 4.5:1 on a code block over the recess and surfaces 0 to 3.

| Token | Use |
| --- | --- |
| `line-subtle` | Edges of cards, panels and previews; dividers. A translucent hairline that reads the same on every surface. |
| `line-default` | Control edges, such as the secondary button and segmented controls |
| `line-strong` | Input edges. At least 3:1 on levels 0 to 3, so an input is findable by its border alone. |
| `line-strong-hover` | Input edges under the pointer: one step brighter. |
| `line-focus` | The violet focus outline, drawn by the `focus-ring` utility. At least 5.8:1 everywhere. |
| `line-brand`, `line-positive`, `line-warning`, `line-danger` | Colored edges, such as an invalid input |
| `line-disabled` | Disabled edges |

**Depth (the shadow channel)**: `shadow-level-1` to `shadow-level-4`, matching the surface level.

- Off by default: depth comes from lightness, and the shadow tokens are transparent.
- `data-depth="shadow"` on `<html>` or any subtree switches the channel on. Shadows are tuned for dark: denser and wider than light-mode shadows, with a faint top edge on levels 2 to 4.
- Put `shadow-level-N` on every surface that sits above another, so a layout gains depth when the channel is switched on with no other change.

`npm run tokens:check` measures every pair above on every surface, composited for the translucent fills, on both the neutral and the tinted surfaces.

### Layout

**Spacing roles**: the space between things, named by how closely they belong together. Use these first.

| Role | Between | Phone | From `sm` (640) | From `lg` (1024) |
| --- | --- | --- | --- | --- |
| `gap-related` | Things that read as one: a label and its field, buttons in a toolbar | 8 | 8 | 8 |
| `gap-group` / `p-group` | Items in a set: fields in a form, cards in a grid; card padding | 16 | 16 | 16 |
| `gap-section` / `py-section` | Sections of a page | 24 | 32 | 32 |
| `px-gutter` | Content and the screen edge; never thinner than the phone's safe area | 16 | 24 | 32 |

`related`, `group` and `section` work with every spacing utility (`gap-`, `p-`, `m-`, `space-y-`...). `gutter` exists only as `px-gutter`, and `pb-gutter` for things pinned to the bottom edge (it also clears the home indicator).

**The 4px grid** (the box): padding, margin and gap otherwise use only `0.5` (2px), `1` (4), `1.5` (6), `2` (8), `3` (12), `4` (16), `5` (20), `6` (24), `8` (32), `10` (40), `12` (48), `16` (64), `20` (80), `24` (96). Spacing inside a component (a button's padding, an icon's gap) uses these. No arbitrary values such as `p-[13px]`. `m-auto` is allowed.

**Control heights**: `h-control-xs` (28px, toolbars and dense rows), `h-control-sm` (32px), `h-control-md` (40px, default), `h-control-lg` (48px). Controls of one size share one height.

**Screen sizes**: Tailwind's own, unchanged: `sm:` 640, `md:` 768, `lg:` 1024, `xl:` 1280, `2xl:` 1536. Pages and the app shell use them. Components never do: they respond to their container, with `@container` on a parent and `@sm:`, `@md:`... on the child, so they work wherever they're placed.

**Content widths**: `max-w-reading` (640, long text), `max-w-form` (480, single-column forms), `max-w-page` (1280, where page content stops).

**App regions**: `w-sidebar` (240), `w-rail` (64, the sidebar collapsed to icons), `w-inspector` (320), `max-w-toast` (360, the toast stack), `h-header` (56), `h-tabbar` (56). The shell by screen size:

| Size | Navigation | Inspector |
| --- | --- | --- |
| Phone, under `md` | Bottom bar (`h-tabbar pb-safe`), up to five destinations; a drawer when there are more | Opens as a sheet |
| Tablet, `md` | Rail, `w-rail`, icons with tooltips | Opens as a sheet |
| Laptop, `lg` | Sidebar, `w-sidebar`, icons and labels | Opens as a sheet |
| Desktop, `xl` | Sidebar | Docked, `w-inspector` |

Regions that don't fit become overlays (the `sheet` motion role) instead of squeezing.

**Grids**: no 12-column grid. Inside a region, a set of items uses `grid grid-fill-sm` / `-md` / `-lg`: as many columns as fit, each at least 192 / 240 / 320px wide.

**Height**: full height is `h-dvh` or `min-h-dvh`, never `h-screen` or `100vh` (a phone's address bar makes those taller than the screen). One scroll area per region: the main area scrolls; header and navigation stay put. A region that scrolls beside others gets `scrollbar-quiet` (thin, faint); one whose content is centred also gets `scrollbar-balanced`, which keeps the scrollbar's space on both sides so the content looks centred. SidebarInset has both.

**Touch and safe areas**:

- Every interactive control has `touch-target`: on touch screens its tap area grows to at least 44px without changing how it looks. It uses the `::after` pseudo-element. `show-touch-targets` on a container outlines every tap area inside at the touch size (a docs tool, not product UI).
- Touch is detected by the pointer (`pointer-coarse:`), not the width. Text fields use `pointer-coarse:text-body-md` (16px) so iPhones don't zoom in on focus.
- `pt-safe` on headers and `pb-safe` on bottom bars keep content clear of the notch and the home indicator. `px-gutter` already respects the side insets.

**Density**: every role and control height is one variable, so a compact density (`data-density="compact"`) can remap them all at once. It is not built yet; it arrives with the first screen that needs it.

### Radius

Radius is named by role, never by size. Tailwind's `rounded-sm`, `rounded-lg` and friends are not used.

| Class | Size | Use |
| --- | --- | --- |
| `rounded-inline` | 4px | Kbd, inline code, small chips, tooltips |
| `rounded-control` | 8px | Buttons, inputs, selects, menu items |
| `rounded-card` | 12px | Cards, popovers, menus, toasts, code blocks |
| `rounded-overlay` | 16px | Dialogs and drawers |
| `rounded-panel` | 16px | App panels and preview stages: the large regions of a layout |
| `rounded-full` | pill | Badges, avatars, switches |

Directional forms keep the role: `rounded-t-card`. A nested surface uses a smaller role than the one it sits in.

### Layering

- Layer order mirrors elevation: a lighter surface also stacks higher.
- Use a named layer, never a number: `z-sticky` (10), `z-dropdown` (20), `z-overlay` (30, drawers and backdrops), `z-popover` (40), `z-toast` (50), `z-tooltip` (60). `z-0` and `z-auto` are allowed for resets.
- Overlays render at the end of the page on their named layer: the sheet on `z-overlay`, menus on `z-popover`, toasts on `z-toast`, tooltips on `z-tooltip`. While a sheet is open, whatever opens on top of it renders inside the sheet's layer (`lib/overlays.ts`), so it stays usable.
- Menus and tooltips are placed against their trigger by Base UI's positioner: `--anchor-gap` (6px) away, a submenu `--submenu-gap` (4px) clear of its menu, flipping when there's no room. `lengthOf()` in `lib/anchor.ts` reads a gap token in pixels for it, and `sideOf()` the side an overlay landed on, so its entrance comes from that side.

### Icons

- [icon](/r/icon.json): `components/ui/icon.tsx`. Lucide icons only (`lucide-react`, pinned at 1.50.0), rendered through `<Icon icon={Search} />` when standing alone, never as a bare `<Search />`. Components take an icon element instead, `<Button icon={<Search />}>`: an element can be written in server code and handed to a component that runs in the browser, which the icon itself can't, and the component sizes and strokes it like `<Icon>`. Custom icons are drawn on Lucide's 24px grid with round ends and joins. Logos are images, not icons.
- **Beside text, leave `size` out.** The icon sizes itself from the line it sits on: the line height minus 4px, never under 12px. 12/16 text gets a 12px icon, 14/20 a 16px icon, 16/24 a 20px icon, 20/28 a 24px icon. It centres on the first line, in a flex row (`flex items-start gap-2`) or inline in a sentence.
- **Standing alone, set `size`**: `xs` 12 (chips), `sm` 16 (small icon button, 32), `md` 20 (medium icon button, 40; bottom bar), `lg` 24 (large icon button, 48), `xl` 32 (feature icons), `2xl` 48 (empty states).
- **Stroke** is set by the system: 7.5% of the icon's size, never under 1px or over 2px, drawn at that thickness at any size. Never pass `strokeWidth`.
- **Colour** comes from the text beside it (`currentColor`), so a danger item or a disabled row colours its icon automatically. A standalone icon takes an `fg-*` token (`text-fg-tertiary` for an empty state). Every `fg-*` token clears 3:1, the contrast a meaningful icon needs. There are no separate icon colour tokens.
- `directional` on arrows and chevrons that mean forward or back flips them in right-to-left languages.
- An icon beside visible text is hidden from screen readers. An icon that stands alone needs `label="..."`, or its button needs an `aria-label`, plus a tooltip.
- Tuning: `--icon-inset`, `--icon-stroke`, `--icon-stroke-min`, `--icon-stroke-max` and the `--icon-*` sizes in `app/globals.css`.

### Type

Built for interfaces on web, mobile web, desktop and native apps. Two tiers, like color.

**Roles**: the named styles, and the only type the system's own components use. A role sets family, size, line height, weight and tracking in one class.

| Role | Size / line height | Weight | Use |
| --- | --- | --- | --- |
| `text-display-lg` / `-md` / `-sm` | 64/72, 48/56, 40/48 | 600 | Hero moments, onboarding, empty states. Steps down one size below 640px. |
| `text-title-md` / `-sm` | 32/40, 24/32 | 600 | Page and screen titles |
| `text-heading-md` / `-sm` | 20/28, 16/24 | 600 | Sections, cards, dialogs |
| `text-body-lg` / `-md` / `-sm` | 20/28, 16/24, 14/20 | 400 | Reading text, and what's typed into a field; `body-md` is the default |
| `text-label-lg` / `-md` / `-sm` | 16/24, 14/20, 12/16 | 500 | Buttons, tabs, menu items, form labels |
| `text-caption` | 12/16 | 400 | Timestamps, helper text, metadata |
| `text-code-md` / `-sm` | 14/20, 12/16 | 400, mono | Code, keys, IDs |

**Primitives**: for product UI when no role fits.

- Sizes: `text-size-12`, `13`, `14`, `15`, `16`, `18`, `20`, `24`, `28`, `32`, `36`, `40`, `48`, `56`, `64`, `72`, `80`. Each carries its own line height on the 4px grid, and tracking at 20px and up. 12px is the floor.
- Weights: Tailwind's own `font-light` (300) to `font-extrabold` (800).
- Families: `font-sans` (text), `font-display`, `font-mono` (code).
- When the same primitive keeps being used for the same job, promote it to a role.

**Why the grid**: every line height is a multiple of 4px, so text lines up with spacing and control heights. A `text-label-md` label (20px line) sits exactly centred in a 40px control.

**Typefaces**: Geist and Geist Mono today. Roles point at three families (`--family-text`, `--family-display`, `--family-code`), and typefaces are primitives (`--typeface-*`). `data-typeface="system"` on `<html>` or any subtree swaps every role; a new typeface is a new primitive plus one such mapping.

**Inline**: `<strong>` is semibold and `<code>`, `<kbd>`, `<pre>` use the code family automatically.

`npm run tokens:check` proves every size sits on the grid and every role points at tokens that exist.

### States

Every component uses the same states, each set by the attribute that already describes it: hover (`:hover`, pointer devices only), pressed (`:active`), focus (`:focus-visible`), selected (`aria-pressed`, `aria-selected`, `aria-checked`, `aria-current`), open (`aria-expanded`), invalid (`aria-invalid`), disabled (`disabled`, or `aria-disabled` to stay focusable), loading (`aria-busy`) and read-only (`readonly`).

- Hover lifts a surface one step and brightens a solid fill one step; press lifts two steps and deepens a fill one step.
- `focus-ring` draws the focus outline (2px `line-focus`, 2px gap) on top of every other state, instantly. Every focusable element has it.
- Selected uses the brand tint fill and its "on" text; hover and press still apply on top.
- Disabled wins over everything, then loading, then pressed, then hover. Selected, open and invalid combine with those.
- Loading keeps the control's size, shows a spinner after 150ms and keeps it for at least 400ms.
- `data-force="hover"`, `"active"` or `"focus"` holds that state still, for previews and documentation only (`hover:`, `active:` and `focus-ring` honour it). Never set it in product UI.

### Motion

Runtime: [Motion](https://motion.dev) (`motion`, pinned at 14.0.0). Import from `motion/react`, never `framer-motion` (its old name), and only in files that start with `"use client"`. Motion is part of every component's design, not decoration added afterwards.

**Box**: product UI may use these when no role fits.

- Durations, by milliseconds: `0`, `50`, `100`, `150`, `200`, `250`, `300`, `350`, `400`, `500` (CSS `duration-150`, Motion `duration[150]` in seconds). `800` and `1600` are for loops. Nothing a person waits on runs longer than 400ms.
- Curves: `ease-out` (arriving, responding), `ease-in` (leaving), `ease-in-out` (moving across the screen), `ease-linear` (loops only).
- From `@/lib/motion`: `spring(300)` (arrives in 300ms, no overshoot), `tween(150, "out")`, `staggerDelay(index)` (30ms apart, capped at six), and `timing` for waits: `timing.tooltipShow` (400ms after hover or focus; hiding is instant) and `timing.tooltipSkip` (within 300ms of one closing, the next shows at once); the menu's submenu waits, `timing.menuSubOpen` (100ms) and `timing.menuSubClose` (150ms); reading times: `timing.toast` (5000ms) and `timing.toastAction` (10000ms); and `timing.copied` (2000ms), how long a copy button's tick stays.

**Roles**: the only motion the system's components use. From `@/lib/motion` unless marked CSS.

| Role | For | Use |
| --- | --- | --- |
| `state` | Hover, press, selection, validity | `transition-state` (CSS): 150ms ease-out on background, border, text color and shadow; 50ms on press |
| `press` | Buttons and anything acting as one | `<motion.button {...motionRole.press}>`: shrinks to 97% while held, springs back |
| `reveal` | Menus, popovers, tooltips, select lists | `{...motionRole.reveal("bottom")}`: the side it opens on; fades and grows toward its trigger in 150ms, fades out in 100ms |
| `overlay` | Dialogs, command palette | `{...motionRole.overlay}` on the panel, `{...motionRole.scrim}` on the backdrop |
| `sheet` | Drawers, side panels, bottom sheets | `{...motionRole.sheet("right")}`: the edge it belongs to |
| `layout` | Size and position changes, hand-offs, neighbours | `<motion.div layout transition={motionRole.layout}>`; shared highlights use `layoutId` |
| `notify` | Toasts and banners that arrive unasked | `{...motionRole.notify("right")}` |
| `fade` | Opacity inside a component (a label giving way to a spinner, an icon swap) | `transition={motionRole.fade}` on the fading element |
| `message` | A message arriving in its own space, such as a field's error | `animate={motionRole.message.space(open, reduce)}` on the space, then `{...motionRole.message.text}` on the words: the space opens, the words slide 4px from where they belong and fade in; leaving, the words go and then the space closes |
| `loop` | Spinners, skeletons | `animate-spin` (800ms, keeps turning under reduced motion), `animate-pulse` (1600ms, stops under reduced motion) (CSS) |

Presence roles (`reveal`, `overlay`, `scrim`, `sheet`, `notify`) need `<AnimatePresence>` around the conditional element so they can leave.

**In context**: things come from where they belong (trigger, edge, centre, corner). A selection moving between siblings slides with `layoutId`. Siblings make room with `layout`. A container arrives first, its items follow with `staggerDelay`; leaving is all at once. Every animation can be interrupted, never blocks input, and focus moves immediately. Only position, size and opacity move; colours change through states.

**Reduced motion**: [motion-root](/r/motion-root.json) wraps the app once in the root layout: `<MotionRoot>{children}</MotionRoot>`. With the device setting on, movement becomes a fade and colour feedback stays. `<MotionRoot reduce>` forces it for an in-app setting. It also groups the tooltips (the first waits; within a moment of one closing the next shows at once), and it's the app's own stacking context (`isolate`), as Base UI asks, so overlays always open above the page whatever z-index the page uses.

### Helpers

- [cn](/r/cn.json): `cn(...classes)`, clsx plus tailwind-merge, configured so the system's own names merge correctly: type roles and sizes, radius roles, `shadow-level-N`, control heights, spacing roles, content widths and regions, `grid-fill-*`, named layers and `transition-state`. Always use it to compose className.
- [motion](/r/motion.json): `lib/motion.ts` (the roles and box helpers) and `lib/motion-tokens.ts` (generated from the theme; never edit by hand).
- [anchor](/r/anchor.json): `lib/anchor.ts`, `lengthOf` (a gap token in pixels, for Base UI's positioner) and `sideOf` (the side an overlay landed on, for its entrance).

## Components

Built on the foundations above, each with every state. The library page (`npm run library:build`) shows each one rendered from its real source.

### Button

[button](/r/button.json): `components/ui/button.tsx`. `import { Button } from "@/components/ui/button"`.

```tsx
<Button>Cancel</Button>                                         // secondary is the default
<Button variant="primary">Save changes</Button>                 // one primary per view
<Button variant="ghost" size="sm" iconEnd={<ArrowRight />} directional>Continue</Button>
<Button variant="danger" loading={deleting}>Delete</Button>
<Button icon={<Settings />} label="Settings" />                     // icon only: label required
<Button icon={<Star />} pressed={starred} onPressedChange={setStarred}>Star</Button>
<Button href="/billing">Billing</Button>                        // renders a real link
<Button type="submit" variant="primary" fullWidth>Create account</Button>
```

- `variant`: `secondary` (default), `primary`, `ghost`, `danger`. `size`: `xs` 28 (toolbars and dense rows), `sm` 32, `md` 40 (default), `lg` 48, matching the control heights.
- `icon` before the label says what the action is; `iconEnd` after it says where it goes. Icons size themselves from the label.
- A ghost button's icons rest in the dim grey (`fg-tertiary`) and turn white with its hover, press and open fills; its text stays white. Use a ghost icon-only button for quiet actions: close, copy, toolbar tools. Don't recolour icons yourself.
- `loading`: keeps its width, shows a spinner once the wait passes 150ms and for at least 400ms, ignores clicks, sets `aria-busy`.
- `pressed` with `onPressedChange` makes a secondary or ghost button a toggle (`aria-pressed`); on, it takes the violet tint.
- `disabled`: no hover, press or motion. `href` renders an `<a>`. The type defaults to `button`, so it never submits a form by accident.
- Press shrinks it to 97% on the `press` motion role (not inside a ButtonGroup); it has `focus-ring` and `touch-target` built in. As a menu's trigger it keeps its pressed fill while the menu is open.
- Rounded with `rounded-control` (8px) to match inputs. Don't restyle it with colour or size classes; choose a variant and size.

### Button group

[button-group](/r/button-group.json): `components/ui/button-group.tsx`. `import { ButtonGroup } from "@/components/ui/button-group"`.

```tsx
<ButtonGroup label="Hand this to an AI">                       // a split button: an action and its menu
  <Button size="sm" icon={<Sparkles />} onClick={copyPrompt}>Copy prompt</Button>
  <DropdownMenu>
    <DropdownMenuTrigger>
      <Button size="sm" icon={<ChevronDown />} label="More ways to hand this to an AI" />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">…</DropdownMenuContent>
  </DropdownMenu>
</ButtonGroup>
<ButtonGroup label="Message">                                   // a few related actions
  <Button size="sm">Archive</Button><Button size="sm">Snooze</Button><Button size="sm">Report</Button>
</ButtonGroup>
```

- Buttons joined into one control: one outline, square inner corners, and a quiet line at each join (`line-subtle`; the pressed colour on primary and danger).
- `label` is required: it names the group (`role="group"`) for screen readers. Each icon-only part still has its own `label`.
- Every part the same variant and size: secondary, primary or danger. Ghost buttons have no edge to join; put them side by side instead.
- Its parts press with colour only (no shrink, so a join never opens). A focused part draws its ring above its neighbours. A split button's arrow keeps its pressed fill while its menu is open, like every menu trigger, and doesn't turn.
- To choose one option of a few, use a Segmented control instead.

### Kbd

[kbd](/r/kbd.json): `components/ui/kbd.tsx`. `import { Kbd } from "@/components/ui/kbd"`.

```tsx
<Kbd>Esc</Kbd>                              // a key, as it reads
<Kbd keys={["mod", "K"]} />                 // ⌘ K on a Mac, Ctrl K elsewhere
<Kbd keys={["mod", "shift", "P"]} />        // keys side by side, no plus
```

- Named keys: `mod`, `shift`, `alt`, `ctrl` (⌘ ⇧ ⌥ ⌃ on a Mac, words elsewhere), `enter`, `esc`, `tab`, `space`, `backspace` and the four arrows. Anything else shows as written. Symbols carry a hidden spoken name ("Command").
- The page renders Ctrl first and switches to ⌘ after it loads on a Mac, so server and browser markup match.
- A quiet fill (`bg-lift-hover`), 20px high (`size="sm"`: 16px, inside a tooltip), `text-label-sm`, `rounded-inline`. Its text inherits the colour around it, like an icon: keep that secondary or brighter (rule 17).
- Not clickable and never moves. Not for code (use inline code); a key people click is a Button with the Kbd inside.

### Card

[card](/r/card.json): `components/ui/card.tsx`. `import { Card, CardTitle, CardDescription } from "@/components/ui/card"`.

```tsx
<Card>
  <CardTitle>Delete project</CardTitle>
  <CardDescription>Removes it and its history for everyone.</CardDescription>
</Card>

<Card href="/components/switch">          // the whole card is one link
  <CardTitle as="h3">Switch</CardTitle>
  <CardDescription>A setting that's on or off.</CardDescription>
</Card>
```

- A see-through `bg-lift` fill, so a card is one step lighter than whatever it sits on, on every surface, and a button inside it still steps above it. Don't give it a surface colour.
- `rounded-card` (12px), `p-4`, `gap-1`, `shadow-level-1`. `CardTitle` is `text-heading-sm` (set `as` to the right heading level); `CardDescription` is `text-body-sm` secondary.
- With `href` it renders one `<a>`: hover steps to `lift-hover`, press to `lift-pressed`, colour only through `transition-state`, with `focus-ring`. It doesn't shrink: pressing is for things that act as buttons.
- A link card holds no other links or buttons (rule 18). A card with actions is a plain `Card` with buttons inside.

### Breadcrumb

[breadcrumb](/r/breadcrumb.json): `components/ui/breadcrumb.tsx`. `import { Breadcrumb } from "@/components/ui/breadcrumb"`.

```tsx
<Breadcrumb
  items={[
    { label: "Components", href: "/components" },
    { label: "Button" },                      // the last item is the current page
  ]}
/>
```

- Above a page's title. One component from an `items` list, so the markup is always right: `<nav aria-label="Breadcrumb">`, an `<ol>`, slash separators hidden from screen readers, and the last item as plain text with `aria-current="page"`.
- `text-body-sm`. Links in `text-fg-tertiary`, brightening to `text-fg-default` on hover (colour only); the current page in `text-fg-secondary`; separators in `text-fg-disabled`.
- In a container narrower than `@md` it shows one "← parent" link instead of the trail. A long trail wraps; once the Menu exists, its middle will fold into "…".
- Keep it off surface 4: tertiary text drops to 4.3:1 there.

### Table

[table](/r/table.json): `components/ui/table.tsx`. `import { Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"`.

```tsx
<Table>
  <TableCaption hidden>Button props</TableCaption>   // every table has a name (rule 19)
  <TableHeader>
    <TableRow><TableHead>Prop</TableHead><TableHead>Default</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell><code>variant</code></TableCell><TableCell>"secondary"</TableCell></TableRow>
  </TableBody>
</Table>
```

- For reading: a hairline frame (`rounded-card`, `border-line-subtle`), the header on a `bg-lift` band, hairline dividers between rows, no hover. Cells `text-body-sm`, 16px by 12px; header labels `text-label-sm` in secondary text. Cells in a row sit on their first line's baseline, so code, keys and text read level.
- `TableHead` sets its own `scope`: `col` in the header, `row` at the start of a body row.
- It never squeezes below `min-w-form` (480px); a narrower space scrolls it sideways inside its frame.
- Every `Table` has a `TableCaption` (`hidden` shows it to screen readers only) or an `aria-label` (rule 19). Never use it for layout. Rows people click, sort or select are a data table, later.

### Segmented control

[segmented-control](/r/segmented-control.json): `components/ui/segmented-control.tsx`. `import { SegmentedControl } from "@/components/ui/segmented-control"`.

```tsx
<SegmentedControl
  label="Package manager"                 // names the group: required
  value={pm}
  onValueChange={setPm}
  options={[{ value: "pnpm", label: "pnpm" }, { value: "npm", label: "npm" }]}
/>
<SegmentedControl label="View" size="md" value={view} onValueChange={setView}
  options={[{ value: "grid", label: "Grid", icon: <LayoutGrid />, iconOnly: true }, { value: "list", label: "List", icon: <List />, iconOnly: true }]} />
```

- One choice out of two to five, taking effect at once. More options or long labels: a select. On or off: a switch.
- A radio group, on Base UI's RadioGroup: `Tab` lands on the chosen option; arrow keys move and choose, wrapping round and skipping disabled options.
- A `bg-lift` track; the chosen option on a raised pill (`bg-lift-pressed`, hairline edge, `shadow-level-1`) that travels on `motionRole.layout`; with reduced motion it jumps. Unselected labels are secondary text.
- `size`: `sm` 32 (default), `md` 40, `lg` 48, the control heights, so it lines up with buttons and inputs. `fullWidth` splits the width equally. `disabled` on the group or an option.
- An icon-only or single-letter option is square; words get the button's side padding.
- `plain` drops the track, for a toolbar whose own surface holds it: options light up on hover like toolbar buttons, and it is 4px shorter.
- An option's `spokenLabel` is read out in place of a short label: `{ value: "sm", label: "S", spokenLabel: "Small" }`.

### Text field

[input](/r/input.json) and [field](/r/field.json): `components/ui/input.tsx` and `components/ui/field.tsx`. `import { Input } from "@/components/ui/input"` and `import { Field, FieldLabel, FieldDescription, FieldError } from "@/components/ui/field"`.

```tsx
<Field name="email">
  <FieldLabel>Email</FieldLabel>
  <FieldDescription>We'll send your receipts here.</FieldDescription>
  <Input type="email" required autoComplete="email" />
  <FieldError match="valueMissing">Enter your email address.</FieldError>
  <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
</Field>
<Field name="company">
  <FieldLabel optional>Company</FieldLabel>
  <Input autoComplete="organization" />
</Field>
<Input type="search" aria-label="Search files" size="sm" icon={<Search />} action={query ? <Button variant="ghost" size="xs" icon={<X />} label="Clear search" onClick={clear} /> : undefined} />
```

- One line of text, on Base UI's Field. Every Input sits in a Field with a FieldLabel above it; on its own (a search box beside its button) it takes `aria-label`.
- The checks are the browser's, on the Input (`required`, `type`, `minLength`, `pattern`); `validate` on the Field adds one of its own; `invalid` marks an error from outside (the server). Each FieldError names the check it's for with `match`; one with no match covers any failure no other names, and `invalid`.
- It checks itself on leaving the field, then as it's typed in once an error shows. Submitting a form shows every error (not the browser's bubble) and focuses the first field that fails. No error state of your own.
- Solid: `bg-surface-2` with the `line-strong` edge (3:1), `line-strong-hover` under the pointer, `line-danger` while invalid. Disabled and read-only are see-through with a `line-default` edge. Typed text is `text-body-sm` (400), 16px on touch screens so phones don't zoom; the label is `text-label-md`, the hint secondary, the error `fg-danger` with an icon, "(optional)" tertiary. Optional fields are marked, required ones aren't.
- Focus: the `field-frame` ring sits on the edge (2px, no gap) and shows on every focus, red while the field is invalid.
- `size`: `sm` 32, `md` 40 (default), `lg` 48, beside the Button's. Inside: `icon`, `prefix` and `suffix` text, one `action` (a ghost xs icon Button); `type="password"` brings its own show and hide.
- Motion: colours through `state`; the ring is instant. An error arrives on the `message` role: its space opens, then the words slide 4px down from the field and fade in; leaving, the words go first. With reduced motion the space opens and closes at once and the words only fade.

### Tooltip

[tooltip](/r/tooltip.json): `components/ui/tooltip.tsx`. `import { Tooltip } from "@/components/ui/tooltip"`.

```tsx
<Tooltip content="Copy" shortcut={["mod", "C"]}>
  <Button icon={<Copy />} label="Copy" variant="ghost" />
</Tooltip>
<Tooltip content="Opens on the right" side="right">…</Tooltip>
```

- A few words of plain text for one control, with an optional shortcut shown as a small Kbd. Nothing clickable inside: that is a popover.
- Wraps one trigger that takes focus. Shows after `timing.tooltipShow` (400ms) on mouse hover or keyboard focus; never on touch, so it only repeats or adds to what's on screen. Hides at once. Within `timing.tooltipSkip` (300ms) of one closing, the next shows at once with no entrance.
- Esc closes it without moving focus; the pointer can move onto it; it stays while hovered or focused (WCAG 1.4.13). The trigger is described by it (`aria-describedby`) unless it only repeats the trigger's label.
- Dark (`bg-surface-4`, hairline, `shadow-level-4`), `text-caption` in default text, `rounded-inline`, wraps at 240px whatever it sits inside, no arrow. Opens on `side` (default `top`), 6px away, and flips when there's no room. Above or below, `align="start"` or `"end"` lines it up with the trigger's edge instead of centring it, for a wide trigger whose text starts at its edge.
- Enters on `motionRole.reveal` from the side it landed on; with reduced motion it fades in place.
- Built on Base UI's Tooltip. `<MotionRoot>` groups every tooltip on the page, so the next shows at once.
- `disabled` keeps it mounted but never showing, for a trigger whose own label is in view (a sidebar item outside the rail); switching it on doesn't rebuild the trigger.

### Toast

[toast](/r/toast.json): `components/ui/toast.tsx`. `import { Toaster, toast } from "@/components/ui/toast"`.

```tsx
// once, in the root layout, inside <MotionRoot>
<Toaster />

// anywhere
toast("Saved")
toast.success("Published", { description: "It's live at /pricing." })
toast("Moved 3 files to the bin", { action: { label: "Undo", onClick: restore } })
toast.error("Couldn't upload", { description: "The file is over 50 MB." })
toast.dismiss(id)                         // or toast.dismiss() for all
```

- Sonner's shape on Base UI's Toast: AI tools already write `toast()`. Base UI keeps the list, the timers and the announcements; the motion runs on the system's roles. `toast()` returns the toast's id, a string.
- How long it stays depends on what it holds: plain `timing.toast` (5s), with an action `timing.toastAction` (10s), an error until closed. Every timer pauses on hover, focus and while the page is hidden.
- A deck at the bottom right (`max-w-toast`, 360; full width on phones, at the gutter): the newest in front, two more peeking behind 12px up and 5% smaller, the rest waiting. Hover or focus opens it into a list 8px apart.
- Neutral: `bg-surface-4`, hairline, `shadow-level-4`, `rounded-card`. `toast.success`, `.warning` and `.error` add an intent-coloured icon. The icon and the action-and-close pair (small ghost buttons) centre on the toast's height; the text reads from the top.
- Motion: arrives on `motionRole.notify` from the bottom edge; the others make room on `motionRole.layout`; leaves drifting 24px toward its edge; swipe or drag right past 45px (or flick) to dismiss. Reduced motion: fades in place.
- Keys: F8 (or Base UI's F6) moves focus to the newest toast; Esc closes the focused one, and focus moves to the next toast or back to where it was. A polite live region; errors are read out at once.
- At most one action, and it must be possible somewhere else too. Not for form errors or decisions.

### Menu

[dropdown-menu](/r/dropdown-menu.json): `components/ui/dropdown-menu.tsx`. `import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent } from "@/components/ui/dropdown-menu"`.

```tsx
<DropdownMenu>
  <DropdownMenuTrigger>
    <Button iconEnd={<ChevronDown />}>Actions</Button>   // wraps one Button, like Tooltip
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem icon={<Pencil />} shortcut={["mod", "E"]} onSelect={edit}>Edit</DropdownMenuItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger icon={<Share />}>Share</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem onSelect={copyLink}>Copy link</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuLabel>View</DropdownMenuLabel>
      <DropdownMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>Show grid</DropdownMenuCheckboxItem>
    </DropdownMenuGroup>
    <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
      <DropdownMenuLabel>Sort by</DropdownMenuLabel>
      <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem disabled description="Only the owner can archive">Archive</DropdownMenuItem>
    <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={remove}>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

- A list of actions or choices opened from one Button. For going to pages use links; for a value in a form, a select.
- Items: `icon` (an icon element, `<Pencil />`), `shortcut` (keys as for Kbd: `["mod", "E"]`), `variant` (`"default"` or `"danger"`), `disabled`, `description` (a grey line under the label), `onSelect`.
- `description` says what an item does, or why it's disabled: a disabled item should say why. Every item kind takes it; screen readers hear it as the item's description.
- `DropdownMenuCheckboxItem` (`checked`, `onCheckedChange`) and `DropdownMenuRadioGroup` (`value`, `onValueChange`) with `DropdownMenuRadioItem` (`value`) stay open when changed; anything else closes the menu.
- `DropdownMenuLabel` names a group; `DropdownMenuSeparator` divides groups.
- Submenus: `DropdownMenuSub` holding a `DropdownMenuSubTrigger` and a `DropdownMenuSubContent`.
- Opens below its trigger, lined up with its start edge, and flips when there's no room. Keyboard: Enter, Space or ↓ opens; arrows move; → and ← open and close a submenu; letters jump; Esc closes.
- `DropdownMenuContent` takes `side` (`"bottom"` or `"top"`) and `align` (`"start"` or `"end"`).
- Look: the popover surface (`bg-surface-4`, hairline, `shadow-level-4`, `rounded-card`) with a 6px inset; items 32px (44px on touch screens) with `rounded-control`. A chosen tick or radio shows a tick at the row's end, so every label starts at the same edge. The highlight is on at once, with no fade; pressing an item shows the pressed colour. Labels are secondary text.
- Motion: opens and closes on `motionRole.reveal`, growing out of its trigger from the side it lands on; a submenu opens after `timing.menuSubOpen` (100ms) of pointing and closes `timing.menuSubClose` (150ms) after the pointer moves to another item. Reduced motion: it fades in place.
- A shortcut is only shown; make the keys work elsewhere too.

### Sheet

[sheet](/r/sheet.json): `components/ui/sheet.tsx`. `import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose } from "@/components/ui/sheet"`.

```tsx
<Sheet>
  <SheetTrigger><Button>Edit profile</Button></SheetTrigger>   // wraps one Button
  <SheetContent side="right" size="md">
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>How others see you on the team.</SheetDescription>
    </SheetHeader>
    {/* fields and content: the body scrolls; header and footer stay in place */}
    <SheetFooter>
      <SheetClose><Button>Cancel</Button></SheetClose>
      <Button variant="primary" onClick={save}>Save</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

- A task that needs room but belongs to this page. A quick decision is a dialog (planned); a page is a page.
- `side`: `"right"` (default), `"left"`, `"top"`, `"bottom"`. `size` for left and right sheets: `sm` 320, `md` 480 (default), `lg` 640. `showClose` (default true) shows the close button. Controlled with `open` and `onOpenChange`.
- Flush against its edge: `bg-surface-1`, hairline, `shadow-level-3`, square corners. On phones it's always a bottom sheet with rounded top corners and a handle, dragged down to close.
- Modal, built on Base UI's Dialog: the page behind is dimmed (`bg-scrim`), blocked, hidden from screen readers and doesn't scroll. Esc, the close button, `SheetClose` or a click on the dimmed page close it. Focus goes to the first field or control (an element marked `data-autofocus` wins; opened by touch, the sheet itself, so no keyboard springs up) and returns to the trigger.
- Motion: `motionRole.sheet(edge)` with `motionRole.scrim`; content arrives all at once. Reduced motion: fades in place.
- While it's open, toasts render inside it and move out of its way; menus and tooltips inside it sit above it.

### Code block

[code-block](/r/code-block.json): `components/ui/code-block.tsx`. `import { CodeBlock } from "@/components/ui/code-block"`.

```tsx
<CodeBlock code={source} lang="tsx" title="components/save-bar.tsx" highlight={[4, 5]} />
<CodeBlock code={source} lineNumbers peek={12} />          // no title: the language shows
```

- Code to read and copy: a usage example, a file, a change. An install command is InstallCommand, one command on its own line CommandLine, and code in a sentence Code (below).
- An async server component: Shiki colours the code on the server with the `--code-*` tokens (`highlight()`, `lib/highlight.ts`), so no highlighting code reaches the browser. `lang` is any Shiki language (`"tsx"` by default). Never pass a Shiki theme.
- Under Next's `cacheComponents`, render it inside a `"use cache"` scope (the page, or a component around the blocks): Shiki reads the clock while colouring, which a prerender refuses outside a cache. The same goes for InstallCommand.
- `highlight`: line numbers from 1. In the code, `// [!code ++]` and `// [!code --]` mark added and removed lines. `lineNumbers` numbers lines in tertiary text.
- Long code (more than `peek` + 4 lines; `peek` is 12) shows a peek that fades at its foot with "Show all N lines" there, opening on `motionRole.layout` and staying open; focus then moves to copy. `peek={false}` shows it all.
- `attached`: code under a preview, on a solid surface (`bg-surface-1`): no header, the copy button floats top right, and it folds to 128px behind a fade into that surface with "View code" in the middle.
- Look: a see-through `bg-lift` card (like Card), hairline, `rounded-card`; a 40px header with the file name in `text-code-sm` secondary text and a copy button. Code is `text-code-md`; highlighted lines get `bg-lift-hover` and a 2px `line-brand` edge; added and removed lines the positive and danger subtle fills.
- Motion: the copy icon crossfades to a tick on `motionRole.fade` and back after `timing.copied` (2s), and "Copied" is announced; `copiedNote` adds a toast saying where to paste. Reduced motion: the height jumps, the fades stay.

### Install command

[install-command](/r/install-command.json): `components/ui/install-command.tsx`. `import { InstallCommand } from "@/components/ui/install-command"`.

```tsx
<InstallCommand commands={{ pnpm: "pnpm dlx morph-ds add button", npm: "npx morph-ds add button", yarn: "yarn dlx morph-ds add button", bun: "bunx morph-ds add button" }} />
```

- The command for every package manager, all four given: a Terminal card whose header switches between them with a plain (trackless) Segmented control, with copy. The choice is shared by every InstallCommand and CommandLine on the page and remembered between visits (`lib/package-manager.ts`). Never build tabs for package managers.
- An async server component, coloured as CodeBlock is; inside `"use cache"` under `cacheComponents`.
- Motion: the pill slides on the Segmented control's motion and the new command fades in on `motionRole.fade`; copy crossfades to a tick. Under 384px wide, "Terminal" gives way so the switch and copy fit.

### Command line

[command-line](/r/command-line.json): `components/ui/command-line.tsx`. `import { CommandLine } from "@/components/ui/command-line"`.

```tsx
<CommandLine command="npm run db:migrate" hint="Brings the database up to this version." copiedNote="Paste it into a terminal in the project's folder." />
<CommandLine label="Install" commands={{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }} />
```

- One command standing on its own (a header, a card, an empty state, a step): a 32px `bg-lift` box with "$", the command in `text-code-sm` and copy, trimmed with an ellipsis when narrow (copy still copies all of it). Never a hand-made box or an Input with a copy button.
- `label` is a word before it, `hint` a Tooltip on it (and makes it focusable), `copiedNote` a toast after a copy. The "$" and the label aren't copied.
- `commands` shows the install command for the package manager chosen on any InstallCommand, and follows a change; it has no switch of its own.

### Code

[code](/r/code.json): `components/ui/code.tsx`. `import { Code } from "@/components/ui/code"`.

```tsx
<p>Run <Code>npm run check</Code> before committing.</p>
<Code tone="brand">"sm" | "md"</Code>
```

- A piece of code in a sentence or a table cell, as a lozenge (Kbd's shape: `bg-lift-hover`, `rounded-inline`, 20px); `tone` is `default`, `brand` (types and values in an API table) or `secondary` (a default value). Long code wraps inside the one lozenge. Lozenges on stacked lines touch, so list several as a row, not a sentence. A key is Kbd.

### Sidebar

[sidebar](/r/sidebar.json): `components/ui/sidebar.tsx`. `import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton, SidebarSections, SidebarFooter, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"`.

```tsx
// app/layout.tsx (a server component): the remembered state, read where it can be
const open = (await cookies()).get("sidebar_state")?.value !== "false";

<SidebarProvider link={Link} defaultOpen={open}>          // Link from next/link
  <Sidebar>                                                // collapsible="icon" by default
    <SidebarHeader><Logo /> Northwind</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/inbox" icon={<Inbox />} badge={3} isActive={path === "/inbox"}>Inbox</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/projects" icon={<Folder />} isActive={path === "/projects"}>Projects</SidebarMenuButton>
            <SidebarMenuSub>
              <SidebarMenuSubItem>
                <SidebarMenuSubButton href="/projects/atlas" isActive={path === "/projects/atlas"}>Atlas</SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>…</SidebarFooter>
  </Sidebar>
  <SidebarInset>
    <header className="flex h-header items-center gap-related px-3"><SidebarTrigger /> …</header>
    {children}
  </SidebarInset>
</SidebarProvider>
```

- The app's main navigation: places in groups, one level of pages under a place. Actions are a Menu; views within a page a Segmented control.
- shadcn's part names, with the system's props: `SidebarMenuButton` takes `href` (else it's a button with `onClick`), `icon` (an icon element, `<Inbox />`), `isActive`, `badge` and `tooltip` (the rail's name; the label when it's text). There is no `asChild`: pass the app's link component once, `<SidebarProvider link={Link}>`; plain `<a>` reloads the page and the marker can't travel.
- `Sidebar` `collapsible`: `"icon"` (default) folds to the 64px rail, so every top-level item needs an icon; `"offcanvas"` hides it to an 8px sliver, so `SidebarInset` keeps its margin, for a sidebar without icons (the component page); `"none"` never collapses. `label` names the `<nav>` ("Main").
- Collapsing: `SidebarTrigger` or Ctrl B / ⌘ B (ignored while typing). Remembered in the `sidebar_state` cookie; pass its value as `defaultOpen` so it renders right at once. `useSidebar()` returns `state`, `isMobile`, `toggleSidebar`, `openMobile`, `setOpenMobile`.
- Screens: the sidebar (`w-sidebar`, 240) from `lg`; the rail (`w-rail`, 64) on tablets, expandable; on phones, under `md`, a bottom sheet (the Sheet) opened by `SidebarTrigger`, closing as soon as a page is chosen.
- `SidebarMenuSub`: a place's pages, folding open with a chevron; they open by themselves while one of them is current. `defaultOpen` on `SidebarMenuItem` starts them open.
- `<SidebarSections sections={[{ id, label }]} />` inside the current page's `SidebarMenuItem`: its sections on a hairline; a line follows the one in view as any area scrolls; each links to `#id`.
- Look: on the canvas, no fill or edge of its own; items as Menu items (32px, 44 on touch, `text-body-sm` in secondary text, 16px icons, `rounded-control`, hover `lift`); the current page on a `lift-hover` fill with default text; group labels `text-label-sm` tertiary. `SidebarInset` is the content on a raised `bg-surface-1` panel (`rounded-panel`, hairline) that scrolls; flush on phones.
- Motion: the current page's fill travels on `motionRole.layout` (a shared layoutId); collapsing to the rail narrows on `layout` while labels fade on `fade`; hiding (`offcanvas`) moves the content out whole, sliding on `layout` and fading on `fade`, so nothing reflows; pages and sections fold on `layout`. Reduced motion: the fill, width and folds jump; fades stay.

## Rules for agents editing these components

`npm run rules:check` enforces every one of them on the system's own code and fails the build on a violation. In a project using the system, `npx morph-ds check` applies the same rules, in their version for product code, to the project's own code.

1. Never use pure black: no `#000000`, no `bg-black` or `text-black`. The canvas is level 0.
2. Shadows only through the depth channel: `shadow-level-1` to `shadow-level-4` (or `shadow-none`). No other `shadow-*`, no `drop-shadow`, `box-shadow` or `ring-*` (Tailwind draws rings with box-shadow). Edges are borders or outlines.
3. Semantic tokens only: no hex or `rgb()`, `hsl()`, `oklch()` literals, no arbitrary values such as `bg-[#123456]` or `text-[var(--violet-400)]`, and no Tailwind palette colors such as `bg-red-500` or `text-white`.
4. One component per file. Inside `components/ui`, import only `react`, `react-dom`, `lucide-react`, `motion/react`, `@/lib/cn`, `@/lib/motion`, `@/lib/anchor`, `@/lib/overlays`, `@/lib/highlight`, `@/lib/package-manager`, `@base-ui/react/<component>` (Base UI does the behaviour of interactive parts) and other `@/components/ui/*` files. No CSS imports, no `framer-motion`, and a file importing `motion/react` starts with `"use client"`.
5. Dark only: no `dark:` variants.
6. Interactive elements are `<button>` or `<a>`, never a clickable `<div>` or `<span>`.
7. Spacing uses the roles (`gap-related`, `gap-group`, `gap-section`, `px-gutter`, `pb-gutter`, `pt-safe`, `pb-safe`) or the 4px grid steps listed above, with no arbitrary values.
8. Radius by role: `rounded-inline`, `-control`, `-card`, `-overlay`, `-panel` or `-full`. Never a size name, and never bare `rounded`.
9. Layers by name: `z-sticky`, `-dropdown`, `-overlay`, `-popover`, `-toast` or `-tooltip`. Never a z-index number.
10. Icons only through `<Icon icon={...} />`, or handed to a component as an element (`icon={<Download />}`), never sized by hand (no `size-*`, `w-*`, `h-*` or `icon-*` classes, no `width`, `height` or `strokeWidth` props): leave `size` out beside text, or set `size="sm"` to `"2xl"` when it stands alone.
11. A color token goes with the utilities of its role: `fg-*` with `text-`, `line-*` with `border-`, `divide-` or `outline-`, surfaces and fills with `bg-`. `text-brand` is a mistake; `text-fg-brand` is right.
12. Type: components use roles only (`text-body-md`, `text-label-sm`...). Product UI may also use size primitives (`text-size-18`), weights (`font-light` to `font-extrabold`) and families. Nobody uses Tailwind's own sizes (`text-sm`, `text-2xl`), arbitrary values (`text-[17px]`, `leading-[1.3]`), line-height overrides other than `leading-none`, or the thin, extralight and black weights.
13. Motion: components animate only through `motionRole`, `transition-state`, `animate-spin` and `animate-pulse`. No `duration-*`, `ease-*`, `delay-*` or other `transition-*` classes in components, no literal timing (`duration: 0.3`, `ease: [...]`, `type: "spring"`), and no `spring()` or `tween()` (those are the box). Product UI may use box durations (`duration-150`), the curves and `spring()`/`tween()`. Nobody uses durations outside the box, arbitrary timing (`duration-[400ms]`), hand-set spring physics (`stiffness`, `damping`, `bounce`, `visualDuration` numbers) or other `animate-*` loops.
14. Motion stays cheap and accessible: no `transition-all` or `transition-[...]`, no `motion-safe:` or `motion-reduce:` variants (they ignore the in-app setting), no `MotionConfig` outside `<MotionRoot>`, and the root layout renders `<MotionRoot>`.
15. Components respond to their container, not the screen: no `sm:`, `md:`, `lg:`, `xl:`, `2xl:`, `max-*:` or `min-[...]:` variants in `components/ui`; use `@container` and `@md:`. Product UI may use both.
16. Sizes come from the system: no `h-screen`, `min-h-screen`, `w-screen`, `vh` or `vw` (use `h-dvh`, `min-h-dvh` or percentages), and no arbitrary widths, heights or offsets such as `w-[300px]` or `top-[3px]` (use spacing steps, fractions like `w-1/2`, content widths or regions). Percentages (`w-[50%]`) are allowed.
17. Keys stay readable: a `<Kbd>` takes the text colour of what it sits in, so never put one inside `text-fg-tertiary` or `text-fg-disabled` text (below 4.5:1 on a key's fill). Use `text-fg-secondary` or brighter.
18. A link card is one link: nothing inside a `<Card href>` may be a link, a button or anything with `onClick`. A card with actions is a plain `<Card>` with buttons inside.
19. Every table has a name: a `<TableCaption>` inside the `<Table>` (with `hidden` when a heading already names it) or an `aria-label` on it.
20. Interactive patterns come from Base UI: a component in `components/ui` that gives an element an ARIA widget role (menu, dialog, tooltip, radio group, tabs, listbox, combobox, slider, switch…) or opens an overlay of its own (a popover, a modal, a portal) is built on the matching `@base-ui/react` part, which brings the keyboard, focus and screen reader behaviour. A native element with an ARIA state (a button with `aria-pressed` or `aria-expanded`) stays native.
21. Product UI uses the system's component, not the raw element it replaces: where the project has the Table, no raw `<table>`; where it has the Input, no raw text `<input>` (text, email, password, search, tel, url or number; use the Input inside a Field with a FieldLabel). Checkboxes, radios and file inputs, which have no component yet, are left alone. Inside `components/ui` the components are built from these elements.
22. A system component's `className` is for placement (margin, and flex or grid placement); its look comes from its props. In product code, no colour, edge, corner, padding, height, type or shadow class on a component from the ui folder, and no width on a control that sizes to its label (Button, Button group, Kbd, Segmented control: `fullWidth` fills a container, `reserve` keeps the widest label's width). Table cells may also take widths, alignment and secondary text; the Sidebar's `SidebarContent` takes top padding, to line its first title up with the page's header.
23. One primary button per view: no second `variant="primary"` Button that always shows (or shows beside the first) in the same component, and none in a list, where it would repeat on every row. A split button joined in a Button group counts once; one branch of a choice (`a ? b : c`) stands in for the other.
24. Navigation is a link: no `onClick` or `onSelect` that only calls `router.push`, `navigate` or `location.assign`, or sets `location.href`. Give the Button, menu item or card `href`, so it opens in a new tab and shows where it goes.

Also:

- Never convey state by color alone: pair it with text, an icon or `sr-only` text.
- Disclosures set `aria-expanded` and `aria-controls`. Every focusable element has `focus-ring`, and every interactive control has `touch-target`.
- Components that use hooks or browser APIs start with `"use client"`.
- A control never changes size when its value changes, so nothing beside it moves under the pointer. When it shows its value as text, reserve the widest value's width: put every value in one grid cell (`inline-grid`, each `col-start-1 row-start-1`) and make all but the current one `invisible`. A Button does this with `reserve`: `<Button reserve={["Follow", "Following"]}>`; never give it a fixed or minimum width.
- To add a color, put it in `app/globals.css`, then run `npm run tokens:sync`. Do not edit the `theme` item in registry.json by hand; it is generated.
- After editing run `npm run check`, then `npx next build && npm run classes:check` (Tailwind silently drops a misspelled class), then `npm run registry:build`.
