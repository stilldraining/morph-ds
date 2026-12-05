# How the design system works

This document explains how the design system is built and why it behaves the way it does. It is written for the people who shape the system and for the AI coding tools that build with it. The token reference and the rules in short form live in [`public/llms.txt`](../public/llms.txt); this is the reasoning underneath them.

## 1. What the system is for

It produces user interfaces: for the web, mobile web, desktop apps and native apps. Nothing else.

It lives in code. There is no design file that the code copies. The codebase is the source of truth, it is built and maintained with AI coding tools (Claude Code, Cursor, Codex), and the parts people need to look at are shown as artifacts generated from the code.

Three consequences shape everything below:

- **Every decision is a token or a rule in code**, because that is the only place an AI tool can reliably find it.
- **Every rule is checked by a script**, because an AI tool that has never seen this document must still be unable to break it.
- **Names follow what AI tools already know** wherever a good name already exists (Tailwind's spacing numbers and weight names), and are invented only where the system needs a concept Tailwind does not have (surfaces, roles, the depth channel).

## 2. The one idea: a box and a menu

Every foundation has two tiers.

- **The box (primitives)**: every raw value the system might ever need. Color ramps, type sizes, weights, typefaces. Values in the box are correct (on the grid, readable, checked), but they carry no meaning. A size of 18px says nothing about what it is for.
- **The menu (semantic tokens and roles)**: a short list of named choices, each pointing into the box. `fg-secondary` means "supporting text" and happens to be `neutral-350`. `text-label-md` means "the label on a medium control" and happens to be 14/20 at weight 500.

Who may use what is fixed:

| | Menu | Box | Made-up values |
| --- | --- | --- | --- |
| The system's own components (`components/ui`) | Yes | No | Never |
| Product UI built with the system | Yes, first | Yes, when the menu has no fit | Never |

Why this split works:

- **Components stay consistent.** They are the pieces everything else is built from, so they can only speak the menu.
- **Product work never hits a wall.** A screen that needs an 18px line of text can have one, from the box, still on the grid.
- **Nothing drifts.** A value that is not in the box does not exist. If a screen needs one, it is added to the box properly, with all its supporting values, and checked.
- **The menu grows from evidence.** When the same box value keeps being used for the same job in product code, that is the signal to give it a name on the menu.

Color is the one place product code also stays on the menu: raw color ramps are not exposed as utilities at all, because a raw color has no safe use without its pairing rules.

## 3. Where things live

| Path | What it holds |
| --- | --- |
| `app/globals.css` | Every token: color primitives and semantics, the depth channel, type primitives and roles, spacing, radius, layers, the motion box and the CSS motion roles. **The only place a token is edited.** |
| `registry.json` | The registry, in shadcn's format. Its `theme` item is generated from `globals.css` by `npm run tokens:sync`; never edit it by hand. Each component ships its guide as one of its ui files, so it lands beside the component. `npm run registry:build` gives each built file that holds TypeScript a JavaScript copy beside it (`scripts/build-javascript.mjs`, with `scripts/lib/javascript.mjs`): the types, type imports, `as` and `satisfies` are cut out where they stand, so the layout and the comments stay as written (a doc comment on a type that goes, goes with it); Babel finds them, and checks each copy is the same program as its own conversion, the one shadcn's CLI uses. A guide's copy has its examples converted. |
| `cli/morph-ds.mjs` | The system's own install command, `npx morph-ds add <name>` (the `morph-ds` package; not yet published), and the only one the docs, guides and pages show: the owner's call (2026-10-27). It reads the registry (the one components.json or `--registry` names, else the one the package carries, so the command and the components it adds are one version), then puts each file in the project's own folders: the `ui` and `lib` aliases in its components.json (`@/components/ui` and `@/lib` without one, or under the one path tsconfig maps, such as T3's `~/`), found through tsconfig's paths (jsconfig's, in a JavaScript project) as TypeScript finds a file in them (following `extends` and `references`; the longest matching path wins), with the files' imports of each other rewritten to those aliases and each guide beside its component. In a monorepo whose `ui` alias points into a workspace package (by a path, or as a package linked in node_modules), everything goes to that package, by its own components.json, and its npm packages into that package's package.json. A JavaScript project (`"tsx": false` in components.json, or a jsconfig.json and no tsconfig.json) gets each file's JavaScript copy from the registry, as shadcn's CLI serves one by converting: the owner's call (2026-10-27); TypeScript stays the recommendation, because the types catch mistakes. It turns away plainly, with nothing written, a Tailwind class prefix (the components' classes have none), a registry with no JavaScript copy for a JavaScript project, and any file that would land outside the project; writes the theme to its own `morph-ds.css`, imported once from the project's stylesheet; and installs the pinned packages with the project's package manager. Setting a project up (the theme's first install), it asks whether to add a note to the project's `AGENTS.md`, which AI coding tools read when they start, telling them the project uses morph-ds and to read each component's guide first (`cli/agents-md.mjs`). In the agent tests, agents with that note were right 60 times in 60, against 54 with the guides alone (`evals/agents/baseline`). `--agents-md` adds it without asking and `--no-agents-md` skips it; with no one to ask (an AI agent running the command), it writes nothing and says how to add it. The note sits in a marked block that later installs keep up to date; the rest of the file is never touched. Claude Code reads `AGENTS.md` only when the project has no `CLAUDE.md` (its docs, checked 2026-11-06), so where the project has a `CLAUDE.md` (or `.claude/CLAUDE.md`), the same answer also adds an `@AGENTS.md` import to the end of it; without that, Claude Code never sees the note. `npx morph-ds check [path...]` checks the project's own code (everything but `node_modules` and build output, or the paths named) against the twenty-four rules in their version for product code, with the theme installed there; the system's own files (the ui folder, and its helpers in lib) are left out. It lists each problem with its file, line, rule and fix, and exits 1 when there are any. Rules 17 to 19 and 22 to 24 read the JSX with the project's own TypeScript; without it they're skipped, and the check says so. Each problem points to the section of an installed guide that explains it (`guideOf` in `cli/rules.mjs`: the component's Rules, which name the rule, or, for the system's own names, any guide's The system around it; the guides build proves each link lands on a section that names its rule), and `--json` gives the whole result as data, for the MCP and other tools. It also says, without failing, when a component and its guide carry different stamps, and when a component has been edited since it was added: `add` records a fingerprint of each component as it wrote it in the comment at its top, and the fingerprint ignores formatting (`cli/stamp.mjs`). The note in `AGENTS.md` tells agents to run it before they finish. `npx morph-ds info` says what morph-ds sees in a project: its language, folders, package manager and registry, each component added with its stamp and whether it has been changed since, and whether the note is in place. With `--json`, check and info give their result as data, and what stops them as data too. Node's own modules only. |
| `cli/mcp.mjs` | `npx morph-ds mcp`: the system served to AI tools over MCP (stdio), from the same package, read-only. Five tools: `find_components` searches the catalogue by job or name ("ask before deleting", "modal") and says of each result whether it's added here, ready to add, or planned (with what to use until then), and finds the recipes; `get_guides` hands over guides by name or another name, the one beside the component when it's been added (it matches the code that runs), else the registry's in the project's language, whole or just the sections asked for, saying when a name was another name ("drawer" is the Sheet); `add_command` gives the add command, run the project's way, and says what's planned or already there; `check` and `project_info` are `morph-ds check --json` and `morph-ds info --json`, run as commands, so the server and the command line can't disagree. It writes nothing: adding stays a command the agent runs, where the person sees it. A layer over what every agent reads without setup (the note, the guides, the check); what it adds is finding by job, and the system before it's installed. Its instructions, which hosts give the model at the start, stay under the 4,096 characters Claude Code keeps. The protocol by hand, so the package keeps to Node's own modules. |
| `cli/registry.mjs` and `cli/registry/` | Where morph-ds reads the system from, for add, info and the MCP alike: the registry `--registry`, `MORPH_DS_REGISTRY` or components.json names, a web address or a folder; else the one the package carries in `cli/registry`, which `npm run registry:build` copies from `public/r` and `public/recipes` (generated, so git ignores it; npm packs it). |
| `components/ui/` | The system's components, one file each. |
| `lib/cn.ts` | `cn()`, the class joiner, taught the system's own names so later classes win correctly. |
| `lib/motion.ts` | The motion roles for Motion, and the box helpers `spring()` and `tween()`. Where a role is tuned. |
| `lib/motion-tokens.ts` | The motion box as numbers for Motion. Generated from `globals.css` by `npm run tokens:sync`; never edit it by hand. |
| `lib/overlays.ts` | The open modal layers (sheets now, dialogs later), so what opens on top of one (the toast stack, a menu, a tooltip) renders inside its layer and stays usable. |
| `lib/highlight.ts` | `highlight()`: Shiki colours code on the server with the `--code-*` tokens, for the Code block and the Install command. |
| `lib/package-manager.ts` | The package manager the reader chose, shared by every Install command and Command line on the page and remembered between visits. |
| `components/ui/<name>.docs.ts` | Each component's write-up: what the code can't say (when to use it, its motion, keyboard, accessibility notes, which colour pairs to measure, related components), plus what a search needs: the other names people use for it (the Sheet is also a drawer, a side panel), the jobs it does, and its versions, newest first, each saying what changed. Lines true only of today's look (a tint, a colour) go in `looks`, apart from the rules, so a morph style can swap them; colours are named by role, never by hue. |
| `lib/planned.ts` | The components the system will have but doesn't yet, each with its other names, jobs and what to use until it exists. The set follows shadcn/ui's, by its names, since agents already know them (the owner's call, 2026-11-06), plus a few of the system's own (Stepper, Choice card, Docked panel, Bottom tab bar). It also holds shadcn's list of components: the guides build fails unless each finds something in the catalogue, by name or another name (shadcn's Drawer is the Sheet, its Sonner the Toast, its Form and Label the Field), or is ruled out with a reason, so when shadcn adds one the build says what to decide. A write-up's "use something else" names one by its name; the guides build fails on anything "planned" that isn't here, so nothing is promised without a stand-in. |
| `recipes/<id>.tsx` and `<id>.recipe.ts` | Recipes: whole screens built from the components, the way the system means them to be put together (agents are asked for screens, not single components). The code is a real file, type-checked, linted and rule-checked as product code; its write-up says what it's for, its other names, what to keep when adapting it (each decision with its reason), and which planned components it stands in for, so the build fails once one of them is built until the recipe uses it. What it uses is read from its imports. `npm run guides:build` writes its guide (`public/recipes/<id>.md`: Uses, Keep, Code), its page (`app/recipes/<id>`, for the behaviour tests and reviews) and its entry in the catalogue. |
| `public/r/catalog.json` | The catalogue: every component, built or planned, as data, served beside the registry's items so the registry's own address finds it. What the MCP's `find_components` searches. A recipe's guide is a path relative to it (`../recipes/<id>.md`), so it's found wherever the registry is served. Generated by `npm run guides:build`, never edited. |
| `lib/generated/docs-data.json` | What the component pages show that the code already says: each component's props (read from its own types, with their comments and defaults), what it installs (from `registry.json`) and its contrast (measured from the tokens, both themes, every state and surface). Generated by `npm run docs:build`, which fails if a prop has no description (a blank cell on the page); `npm run check` also fails when the file is stale. Never edit it by hand. |
| `lib/anchor.ts` | What overlays placed against a trigger need around Base UI's positioner: a gap token in pixels, and the side an overlay landed on. |
| `app/(docs)/` | The docs site: one layout and one sidebar over the Docs pages (`docs/`, at `/docs`) and the component pages (`components/`, at `/components/<name>`), so the sidebar stays put between them. A Docs page is data (`docs/pages/<page>.ts`), drawn with the system's components and written as Markdown from the same data, at `/docs/md/<page>.md` (what View as Markdown opens), so the two can't differ. A count a page states is read from the source (`docs/facts.ts`), never typed. Until there's a home page, `/` opens `/docs`. `npm run site:snapshot` saves every page as plain files for review. |
| `scripts/` | The checks and the token sync. |
| `public/llms.txt` | The reference AI tools read: tokens, roles, the twenty-four rules. |
| `docs/how-it-works.md` | This document. |

## 4. Color and depth

### Two tiers

- **Primitives** are ramps: `--neutral-100` to `--neutral-1000`, `--violet-50` to `--violet-900` (with `--violet-450`, the hover step), green, yellow and red at 200, 300 and 400, `--white`, and `--ink`, pure black used only for shadows and scrims. Primitives are CSS variables only. They are deliberately not Tailwind utilities, so there is no `bg-violet-500` to reach for.
- **How the ramps are made.** Each ramp is built in OKLCH, a perceptual colour space: lightness steps look even, and each step is pushed as colourful as a screen can show at that lightness. The neutrals carry a whisper of cool (chroma 0.004) so black doesn't look dead. The accent is Iris, a violet at hue 284, at the "Refined" intensity: a little below maximum saturation, with a deep fill for white text. The generator and its candidates live outside the repository; the values are what `globals.css` holds.
- **Semantic tokens** only ever point at primitives, and they are what components use. Changing a brand color means changing a primitive; every semantic token that uses it follows.

### The naming grammar

Semantic names read role first, then intent, then emphasis or state. Knowing the grammar is enough to guess a token without looking it up.

- **Surfaces**, `surface-0` to `surface-5`: the elevation ladder.
- **Text and icons**, `fg-*`: `fg-default`, `fg-secondary`, `fg-tertiary`, `fg-disabled`, the intent colors `fg-brand`, `fg-positive`, `fg-warning`, `fg-danger`, and the "on" pairs described below.
- **Fills**, by intent: `brand`, `positive`, `warning`, `danger`, each with `-hover`, `-pressed`, `-subtle`, `-subtle-hover` and `-subtle-pressed`. Plus `disabled` and `scrim`.
- **Syntax**, `--code-*`: `fg`, `keyword`, `string`, `function`, `constant`, `comment`, `punctuation`, `parameter`. Variables rather than utilities, because only the code block's `code-body` utility uses them.
- **Lines**, `line-*`: `line-subtle`, `line-default`, `line-strong`, `line-focus`, the intent lines, and `line-disabled`.

Rule 11 binds each family to its kind of utility: `fg-*` goes with `text-`, `line-*` with `border-`, `divide-` and `outline-`, and surfaces and fills with `bg-`. This catches the easiest mistake to make, `text-brand`, which would paint text in the fill color.

### Surfaces and elevation

Depth comes from lightness. The closer a surface is to the user, the lighter it is. The canvas is near-black, not pure black: it reads as black and keeps nearly all of the OLED battery saving, without text shimmering at its edges or smearing as you scroll.

| Surface | Use | Near-black |
| --- | --- | --- |
| recess | Quietened content on the canvas (see below) | `#060607` |
| 0 | App canvas | `#0b0b0d` |
| 1 | Cards and panels | `#111113` |
| 2 | Inputs, controls | `#18181a` |
| 3 | Dialogs and drawers; hover of a level-2 control | `#1f1f21` |
| 4 | Popovers, menus, tooltips; press of a level-2 control | `#262628` |
| 5 | Level 4 plus the focus ring (same shade) | `#262628` |

Each step is 3 OKLab lightness points, so the steps read as even. Hover lifts a control one level and press lifts it two. Default text is `#eeeef1`, a touch below white, so it doesn't shimmer against the black.

**Up and down.** Raising something brings it forward; recessing it moves it back and quietens it. Both are allowed, with one rule each:

- **Controls never step darker** than what they sit on. Anything you press, type into or choose is always at or above its surface. Neutral controls use **lift** (`bg-lift`, `-hover`, `-pressed`): translucent light at 4%, 7% and 10%, so a secondary button is one step above the canvas, a card, a dialog or a menu alike. A solid surface step can't do that: a `surface-2` button inside a `surface-3` dialog would be darker than its background.
- **Content may recess one step** below its parent: a de-emphasised sidebar, a code well, an archived section, a footer. Inside a card that is `surface-0`; on the canvas, which has nothing below it, it is `surface-recess` (`#060607`, the same 3-point step down). One step only: near-black has little room before pure black, and a second level of recess adds confusion rather than hierarchy.

A translucent dark layer was considered for recess, mirroring lift, and rejected: darkening multiplies, so 30% black barely changes the canvas (1.7 points) but drops a menu surface by 4.8. Light adds evenly; dark doesn't. It was tried again (2026-10-24) as a gentler `sink` token, 20% ink, for a panel behind the API table's facts on the component page, and removed the same day: it deepened on higher surfaces, needed its own fainter divider, and lozenges for the values did the job better with nothing new in the system.

An optional violet tint (`data-theme="violet-tint"`) replaces the five surface shades with faintly violet ones at the same perceptual lightness (`#0a0b10` for the canvas). It works on `<html>` or on any part of a page.

### The accent

The brand colour is Iris, a violet. Primary buttons are "Electric": a deep, saturated violet fill (`#6846f1`) with white text. Hover steps only slightly brighter (`#6e4ffa`, the 450 step) so white text never drops below 4.5:1, and press deepens (`#592edc`). Violet as text (`fg-brand`) and as the focus ring uses the lighter 300 and 400 steps, which clear contrast on every surface. There is no glow; it was considered and left out.

### Fills and their states

- **Solid fills** brighten on hover and deepen on press. Status fills move one ramp step; the brand fill moves to its own 450 hover step, so its white text keeps its contrast.
- **Subtle fills** are translucent tints of the intent color (12%, 18% and 24%). Because they are translucent they sit correctly on whatever surface is under them, instead of being tuned for one.

### "On" pairs

Every fill has text made for it. `fg-on-brand` goes on `bg-brand`; `fg-on-brand-subtle` goes on `bg-brand-subtle`. Text is never chosen independently of what it sits on, which is how "works on every color" is guaranteed rather than hoped for.

### Lines

`line-subtle` and `line-default` are translucent light (8% and 14%), like the lift fills, so an edge reads the same on every surface instead of fading out on some. They sit at about 1.2:1 and 1.4:1, the faint hairlines shadcn and Affect UI use: `line-subtle` edges cards, panels and previews and draws dividers; `line-default` edges controls such as the secondary button. `line-strong` exists so inputs can be found by their edge alone: it clears 3:1 against levels 0 to 3. `line-focus` is the violet focus outline and clears 5.81:1 everywhere.

### What is measured

`npm run tokens:check` measures every pair on every surface it can sit on, compositing the translucent fills first, for both the neutral and the tinted surfaces:

| Pair | Worst case | Threshold |
| --- | --- | --- |
| `fg-default` on surfaces 0 to 4 | 12.99:1 | 7 (AAA) |
| `fg-secondary` on surfaces 0 to 4 | 6.64:1 | 4.5 |
| `fg-tertiary` on surfaces 0 to 3 / on 4 | 4.71:1 / 4.31:1 | 4.5 / 3 (large text only) |
| `fg-disabled` on surfaces 0 to 4 | 3.37:1 | 3 |
| Intent text on surfaces 0 to 3 | 6.90:1 | 4.5 |
| "On" text on solid fills, every state | 5.05:1 | 4.5 |
| "On" text on subtle fills, every state, every surface | 6.85:1 | 4.5 |
| `line-strong` on surfaces 0 to 3 | 3.68:1 | 3 |
| `line-focus` on surfaces 0 to 4 | 5.81:1 | 3 |

### The depth channel

Shadows are allowed, through one channel only: `shadow-level-1` to `shadow-level-4`, matching the surface level.

- **Off by default.** The channel tokens are transparent, so depth comes from lightness alone. (They are a zero, transparent shadow rather than `none`, because Tailwind combines shadows in a list and `none` would invalidate it.)
- **On with `data-depth="shadow"`**, on `<html>` or any part of a page. The library shows it on; each product chooses for itself. The shadows are tuned for dark interfaces: denser and wider than light-mode shadows, with a faint top highlight on levels 2 to 4 so an edge still reads.
- **Components always carry their level**, so a whole layout gains depth when the channel is switched on, with no other change.

Rule 2 allows no other shadow: no `shadow-lg`, no `drop-shadow`, no `box-shadow`, and no `ring-*` (Tailwind draws rings with box-shadow).

## 5. Type, in depth

### What the type system has to do

Interfaces are not documents. Most text in a product is 12 to 16 pixels: labels, values, table cells, menu items. Large sizes appear rarely, on page titles, onboarding and empty states. Text also has to sit inside controls of fixed height, line up with the spacing grid, scale with the user's system text settings, and work on screens from a phone to a desktop.

### The box: sizes

There are 17 sizes. Each is a pair: a font size and the line height that belongs to it.

| Size | Line height | Line height ÷ size | Tracking |
| --- | --- | --- | --- |
| 12 | 16 | 1.33 | |
| 13 | 20 | 1.54 | |
| 14 | 20 | 1.43 | |
| 15 | 24 | 1.60 | |
| 16 | 24 | 1.50 | |
| 18 | 28 | 1.56 | |
| 20 | 28 | 1.40 | -0.01em |
| 24 | 32 | 1.33 | -0.015em |
| 28 | 36 | 1.29 | -0.02em |
| 32 | 40 | 1.25 | -0.02em |
| 36 | 44 | 1.22 | -0.025em |
| 40 | 48 | 1.20 | -0.025em |
| 48 | 56 | 1.17 | -0.025em |
| 56 | 64 | 1.14 | -0.025em |
| 64 | 72 | 1.13 | -0.025em |
| 72 | 80 | 1.11 | -0.025em |
| 80 | 88 | 1.10 | -0.025em |

How the sizes were chosen:

- **Fine steps where interface text lives.** Between 12 and 16 a single pixel is visible, so 12, 13, 14, 15 and 16 are all available. 13 and 15 exist for dense interfaces and for fine-tuning; the roles only use 12, 14 and 16.
- **Wider steps above 16**, where sizes are rare and small differences don't read: 18, 20, 24, 28, 32, 36, 40, then 48, 56, 64, 72, 80.
- **12px is the floor.** Nothing in an interface should be smaller. The type check fails on anything below it.

How the line heights were chosen:

- **Every line height is a multiple of 4px.** Text boxes then land on the same grid as spacing and control heights. A block of three lines of 14/20 text is 60px, a clean grid value, and sits flush with 4px-based spacing above and below it.
- **The ratio tightens as text grows**, from about 1.5 for small text to 1.1 for the largest. Small text needs air between lines to stay readable; large text set loosely looks like separate lines rather than one heading.
- **Each size takes the nearest grid value that keeps that ratio sensible.** That is why 13 gets 20 (1.54) while 14 also gets 20 (1.43): 16 would be too tight for 13px running text.

How tracking was chosen:

- **Large text is tightened.** Letter spacing designed for reading sizes looks loose when scaled up, so sizes from 20px up are tightened progressively, to -0.025em at 36px and above.
- **Body sizes are untouched.**
- **Small labels and captions get a hair of extra space** in their roles (+0.005em and +0.01em), which helps 12px text stay legible on dark backgrounds.

All sizes are in rem, so a person's system text-size setting scales the whole interface, on every platform.

### The box: weights

Weights use Tailwind's own names, because AI tools already write them fluently: `font-light` (300), `font-normal` (400), `font-medium` (500), `font-semibold` (600), `font-bold` (700), `font-extrabold` (800). Geist is a variable font, so every weight costs the same to load as one.

Thin (100), extralight (200) and black (900) are outside the range. They are hard to read on dark backgrounds at interface sizes, and rule 12 rejects them.

### The box: typefaces and families

Typefaces never appear in a role directly. There is one layer between them:

1. **Typefaces** are primitives: `--typeface-geist`, `--typeface-geist-mono`, and `--typeface-system` and `--typeface-system-mono` as the second set.
2. **Families** are what roles point at: `--family-text`, `--family-display` and `--family-code`.
3. **Roles** use a family, never a typeface.

So swapping typefaces changes three lines, not sixteen roles. `data-typeface="system"` on `<html>` or any part of a page remaps all three families, and every role follows. A new typeface for the system's identity is two steps: add it as a typeface primitive, then add a `data-typeface` mapping that points the families at it. Today text and display both use Geist; giving display its own face later is a one-line change.

### The menu: roles

A role sets everything about a piece of text in one class: family, size, line height, weight and tracking.

| Role | Size / line height | Weight | Family | Use |
| --- | --- | --- | --- | --- |
| `text-display-lg` | 64/72 (48/56 on small screens) | 600 | display | Hero moments |
| `text-display-md` | 48/56 (40/48) | 600 | display | Onboarding, large empty states |
| `text-display-sm` | 40/48 (32/40) | 600 | display | Smaller hero moments |
| `text-title-md` | 32/40 | 600 | display | Page and screen titles |
| `text-title-sm` | 24/32 | 600 | display | Smaller page titles |
| `text-heading-md` | 20/28 | 600 | text | Section headings, dialog titles |
| `text-heading-sm` | 16/24 | 600 | text | Card and group headings |
| `text-body-lg` | 20/28 | 400 | text | Lead paragraphs |
| `text-body-md` | 16/24 | 400 | text | Default reading text |
| `text-body-sm` | 14/20 | 400 | text | Dense reading text, table cells |
| `text-label-lg` | 16/24 | 500 | text | Large controls |
| `text-label-md` | 14/20 | 500 | text | Buttons, inputs, tabs, menu items |
| `text-label-sm` | 12/16 | 500 | text | Small controls, badges |
| `text-caption` | 12/16 | 400 | text | Timestamps, helper text, metadata |
| `text-code-md` | 14/20 | 400 | code | Code blocks, keys |
| `text-code-sm` | 12/16 | 400 | code | IDs, hashes, inline numbers |

Why weights carry meaning: there are only three in the roles, and each says what the text is. 400 is for reading, 500 is for things you operate, 600 is for things that organise the page. A reader learns this without being told, and an AI tool can't pick the wrong weight for a label because the label role already has it.

### Why line heights on the grid replace "single-line" styles

Many systems, Figma's SDS among them, keep a second set of text styles at a line height of 1 so text centres inside buttons. They need it because their normal line height is a fraction (1.4 × 16 = 22.4px), which can never centre exactly in a whole-pixel control.

Here every line height is a whole multiple of 4, and so is every control height, so the centring is exact with the normal styles:

| Control | Label role | Space above, text, space below |
| --- | --- | --- |
| `h-control-xs` (28px) | `text-label-md` (20px line) | 4 + 20 + 4 |
| `h-control-sm` (32px) | `text-label-sm` (16px line) | 8 + 16 + 8 |
| `h-control-md` (40px) | `text-label-md` (20px line) | 10 + 20 + 10 |
| `h-control-lg` (48px) | `text-label-lg` (24px line) | 12 + 24 + 12 |

One set of styles, no exceptions. That is fewer things to choose between and nothing for an AI tool to pick wrongly.

### Small screens

Below 640px only the display roles step down one size, each to a pair that is still on the grid. Everything else stays put: 16px body text is already right on a phone, and titles at 32px still fit.

The steps are deliberate rather than fluid. Fluid type (`clamp()`) produces sizes like 17.3px whose line heights fall between grid lines, which would break the alignment everything else depends on.

### Inline text

Inside running text, `<strong>` is semibold and `<code>`, `<kbd>`, `<samp>` and `<pre>` use the code family automatically. They are part of the reading roles rather than one-off overrides.

### What is not allowed, and why

| Not allowed | Why |
| --- | --- |
| Tailwind's own sizes (`text-sm`, `text-2xl`...) | They are a different scale with line heights off our grid. Their names look valid, which makes them the easiest mistake. |
| Arbitrary sizes and line heights (`text-[17px]`, `leading-[1.3]`) | They bypass the box. If a size is needed, it is added to the box with its line height. |
| Line-height overrides (`leading-6`, `leading-tight`...) | Every size already carries its line height. `leading-none` is allowed for icon-only and single-glyph cases. |
| Thin, extralight and black weights | Unreadable on dark backgrounds at interface sizes. |
| Size primitives, weights or tracking inside `components/ui` | Components speak the menu only. |

### Growing the type system

To add a size to the box:

1. Add `--size-N` and `--leading-N` to the `:root` block in `app/globals.css`, with the line height on the 4px grid.
2. Add `--text-size-N`, `--text-size-N--line-height` and, from 20px up, `--text-size-N--letter-spacing` to the `@theme inline` block.
3. Add `size-N` to the list in `lib/cn.ts` so it merges correctly.
4. Run `npm run tokens:sync` and `npm run check`.

To promote a box value to the menu, add a `@utility text-<role>` in `app/globals.css` built from primitives and families, add its name to `lib/cn.ts`, and list it in `public/llms.txt` and this document.

### How type is enforced

- `npm run tokens:check` runs the type check: every size has a line height on the 4px grid, nothing is under 12px, a size's name matches its value, and every role points at tokens that exist, including the small-screen display sizes.
- `npm run rules:check` applies rule 12 to every file, with the stricter version for `components/ui`.
- `cn()` knows every role and size, so `cn("text-body-md", className)` with `className="text-size-18"` resolves to the 18px size instead of keeping both.

## 6. States and motion

States say what a control is doing. Motion says how it got there and where it came from. They are one foundation, because every state change is also a small movement in time. Every value here is a first pass, expected to be tuned once real components exist; each lives in exactly one place so that tuning is cheap.

### States

Every component uses the same states, and each state is switched on by the attribute that already describes it to assistive technology. A toggle looks pressed because it has `aria-pressed="true"`, so what it looks like and what a screen reader hears can never disagree.

| State | Set by | What changes | Timing |
| --- | --- | --- | --- |
| Hover | `:hover`, on devices that can hover | Surface up one step; solid fills brighten one step | 150ms ease-out |
| Pressed | `:active` | Surface up two steps; solid fills deepen one step | 50ms in, 150ms back |
| Focus | `:focus-visible` | The `focus-ring` utility: 2px `line-focus` outline with a 2px gap, on top of every other state | Instant |
| Selected | `aria-pressed`, `aria-selected`, `aria-checked`, `aria-current` | Brand tint fill and its "on" text; hover and press still apply on top | 150ms ease-out |
| Open | `aria-expanded` | The trigger keeps its pressed look while what it opened is showing | 150ms ease-out |
| Invalid | `aria-invalid` | Danger edge plus a message saying how to fix it; the focus ring is unchanged | 150ms ease-out |
| Disabled | `disabled`, or `aria-disabled` when it must stay focusable to explain why | Disabled fill and text; hover and press off | None |
| Loading | `aria-busy` | Keeps its size; a spinner replaces the label; clicks are ignored | The spinner waits 150ms, then shows for at least 400ms |
| Read-only | `readonly` | Looks like content at rest; text can be selected; no hover | None |

When states meet, disabled wins, then loading, then pressed, then hover. Selected, open and invalid sit underneath and combine with those. Focus always draws on top. Tailwind's `hover:` already applies only on devices that can hover, so nothing stays stuck in hover after a tap.

A control never changes size when its value changes. The owner caught the component page's phone dock growing 27px between Rest and Disabled, which moved every button in it by up to 14px between taps. A control that shows its value as text keeps the widest value's width by stacking every value in one grid cell with only the current one visible, which measures the real text rather than guessing a width. Button does this itself: `reserve` takes the other labels it can show (`reserve={["Follow", "Following"]}`), so a button never needs a hand-set width. Swatches, letters and pictures already follow it, since every choice is the same size.

The component page's dock stays small: colour dots, size letters, pictures, and steppers through named choices, with no words of its own. On 2026-11-14 it became a sentence that said what the stage showed ("A medium primary button with an icon before at rest"), because bare values ("One key", "Mac") didn't say what each control changed. The owner compared the two side by side and chose the small dock back (2026-11-16), with each control named in a tooltip while the pointer is on it or focus is in it. Pointing at a choice still previews it and the corner says what it means; the tooltip says which control it belongs to. Touch screens have no hover, so each dock menu's first line is the control's name. On a phone each control is one menu, and a stepper's value shows in its short form ("Split", "Win") so four controls and the tools fit in 390px.

The stage changes the component itself, never what's around it (the owner, 2026-11-16: "its not for showing examples of the component. its about allowing people to change its states (if it has any)"). A control earns its place by one test: does the component's own code respond to it? A prop that changes how it looks or behaves (variant, size, side, platform) is a dock control. A state it enters, from the reader (hover, press, focus, open, invalid) or by itself (loading), is the State stepper. A condition of the reader's setup that it reads (reduced motion, touch, the width of its container) is a tool on the rail, so the Breadcrumb's fold is shown by the width tool, not by a panel drawn behind it. Anything else is a scene: what it sits on, what it sits inside, what's put in it, which words it shows. Scenes stay off the stage; they live in the guides, and on the page of the component that hosts them (a key in a tooltip is the Tooltip's to show). A component that can't work alone gets the smallest fixed host it needs (a trigger for a Tooltip), which is never a control. A control never has greyed-out choices: if some combinations can't happen, the stage picks one setup where every choice works (the Card's stage is a link card, the only card with states; at rest it looks exactly like a plain one). Each tool is there only when it shows something: slow and reduced motion where something moves, tap areas where something can be tapped, width where the component answers to its container, reset where there's a dock. Kbd, Card, Breadcrumb and Button group had grown scene controls (where a key appears, what a card sits on, a breadcrumb in a panel, three different groups) and lost them on 2026-11-17, after an outside review checked the test against all sixteen components.

An overlay (a menu, a tooltip, a toast, a sheet) is always drawn on the stage, as live as it can be without lying, and the real one is one press of its fixed trigger away, on the same spot. The shown thing never vanishes, so every change in the dock shows at once (the owner, 2026-11-17, after a Toast stage that swapped the toast for a button: "the user can not see how the changes reflect the toast until the press the button"). The drawing answers the pointer the way the real one does: the Menu's items highlight and press with the real items' own styles, so the two can't drift. The real one brings what only a real one can: its motion, its keys, its closing. A real overlay is never forced open instead: half of what a menu does is close, and a forced-open sheet would hold the whole page. The toast differs only in where the real one lands: there's one stack per app, so Preview live sends it to the page's corner.

A state can be held still: `data-force="hover"`, `"active"` or `"focus"` switches it on without a pointer or keyboard. The stylesheet redefines Tailwind's `hover:` and `active:` variants, and `focus-ring`, to match the attribute too, so the component page's preview shows a real component in a held state rather than a copy of its styles. The library, which renders components to static HTML, uses the same attribute. Only previews and documentation set it.

### The box

- **Durations**, named by their milliseconds: `--duration-0`, `50`, `100`, `150`, `200`, `250`, `300`, `350`, `400`, `500`, and `800` and `1600` for loops. Nothing a person waits on runs longer than 400ms. Product code uses them as `duration-150`; Tailwind accepts any number there, so rule 13 holds it to these.
- **Curves**, under Tailwind's own names so AI tools already know them: `ease-out` (arriving and responding), `ease-in` (leaving), `ease-in-out` (moving across the screen). `ease-linear` is for loops only.
- **Springs** are set by how long they take to arrive (a duration from above). They settle without overshoot: there is no bounce in the system for now.
- **Stagger**: `--stagger-step`, 30ms between siblings that arrive as a group, capped at six so the last never waits more than 150ms.

Motion runs in JavaScript, so it gets the same numbers through `lib/motion-tokens.ts`, generated from `globals.css`. `tokens:check` fails if the two drift.

### The menu: nine roles

Components animate only through roles. Each role sets entering, leaving and reduced motion together.

| Role | For | Entering | Leaving | Lives in |
| --- | --- | --- | --- | --- |
| `state` | Hover, press, selection, validity | 150ms ease-out; press 50ms ease-in | 150ms ease-out | `transition-state` (CSS) |
| `press` | Buttons and anything acting as one | Shrinks to 97%, 100ms spring | Back, 250ms spring | `motionRole.press` |
| `reveal` | Menus, popovers, tooltips, select lists | Fades and grows from 96%, 4px toward its trigger, 150ms ease-out | Fades, 100ms ease-in | `motion-reveal` (CSS, on Base UI's marks); `motionRole.reveal(side)` |
| `overlay` | Dialogs, command palette | Rises 8px and grows from 96%, 250ms spring; `scrim` fades in 200ms | Fades and settles to 98%, 150ms ease-in | `motionRole.overlay`, `motionRole.scrim` |
| `sheet` | Drawers, side panels, bottom sheets | Slides in from its edge, 350ms spring; `scrim` fades in 200ms | Back to its edge, 250ms ease-in; `scrim` clears with it | `motion-sheet`, `motion-drawer`, `motion-scrim` (CSS); `motionRole.sheet(edge)`, `motionRole.scrim` |
| `layout` | Size and position changes, hand-offs, neighbours | 300ms spring | 300ms spring | `motionRole.layout` |
| `notify` | Toasts and banners that arrive unasked | Slides in from its edge, 400ms spring | Fades and drifts 24px, 200ms ease-in | `motionRole.notify(edge)` |
| `fade` | Opacity inside a component: a label giving way to a spinner, an icon swap | 150ms ease-out | 150ms ease-out | `motionRole.fade` |
| `loop` | Spinners, skeletons | `animate-spin` 800ms linear; `animate-pulse` 1600ms | Stops | CSS |

Popups (tooltips, menus, sheets, and later popovers, selects and dialogs) move on the CSS roles, which Base UI's own marks switch, as shadcn's Base UI parts do: Base UI knows the side a popup landed on, marks a tooltip taking over from its neighbour, and keeps a closing popup until its transition ends, so the system adds no code of its own (the owner's call, 2026-12-05, after hand-built popup code kept breaking). Everything else moves with Motion: a role spread on a Motion component, `<motion.div {...motionRole.notify("right")} />`, or as a transition, `<motion.div layout transition={motionRole.layout} />`. The CSS springs are Motion's own, generated into `globals.css` by `npm run tokens:sync`, so both move on the same curves. Exits are faster than entrances because the person has already moved on.

`transition-state` animates background, border, text colour and the shadow channel, never opacity or transforms. Those belong to the movement roles, so two never fight over one property.

### In context

These rules govern how a component moves in relation to what is around it.

- **Things come from where they belong.** Menus grow from their trigger, sheets from their edge, dialogs from just below centre, toasts from their corner.
- **Hand-offs travel.** When a selection moves between siblings (tabs, segmented controls), the highlight slides across with `layoutId` instead of fading out and in. The Sidebar is the exception: its places sit in separate lists with gaps between them, so its fill crossfades (the owner's call, 2026-12-04).
- **Neighbours make room.** Items added or removed in a list move their siblings with `layout`, never jump.
- **Parent first, children after.** A container arrives, then its items follow `staggerDelay(index)` apart. Leaving happens all at once.
- **Tooltips wait, then skip the wait.** A tooltip shows 400ms after hover or focus (`timing.tooltipShow`) and hides at once. Moving to another within 300ms (`timing.tooltipSkip`) shows it straight away, with no entrance, so scanning a toolbar isn't slow.
- **Messages stay long enough to read.** A toast stays 5s (`timing.toast`), 10s with an action (`timing.toastAction`), and an error until it's closed. A copy button's tick stays 2s (`timing.copied`). These are reading times, not motion, so they sit beside the tooltip's waits rather than in the duration box.
- **Everything can be interrupted.** Changing your mind halfway turns an animation back from wherever it is. Nothing queues, no animation blocks a click or a keypress, and focus moves at once, not after the animation.
- **Only position, size and opacity move.** Colours and shadows change through states.

### Reduced motion

`<MotionRoot>` wraps the app once, in the root layout. With the device's Reduced Motion setting on, Motion makes transforms and layout animations jump to their end while opacity still animates. Every role that moves something large also fades it, so with reduced motion a sheet, dialog or toast fades in place. Colour feedback stays, because it is not movement. The spinner keeps turning because it says something is happening; the pulse stops.

A product can force reduced motion for an in-app setting with `<MotionRoot reduce>`, which also sets `data-motion="reduce"` on `<html>` for the CSS loops. The popups' CSS roles take it from Motion's setting instead, marked on each popup (`data-reduce`), so a setting reaches exactly the popups of what it holds: a stage's Reduced motion switch reaches its component's popups, never the stage's own tooltips and menus.

### Tuning

- A raw value (a duration, a curve): edit `app/globals.css`, then `npm run tokens:sync`.
- How a role moves (its distance, scale, which duration it uses): edit `lib/motion.ts`. Every component using the role follows.
- A new duration: add it to the box first. Rule 13 rejects a duration that is not there, and the role types will not accept one either.

## 7. Layout

Layout decides where things sit and how much room they get, from a phone held in one hand to a wide desktop window. Like the rest, the values are a first pass, each in one place so they can be tuned.

### The box

Tailwind's own, unchanged, because AI tools already write them correctly:

- **The 4px spacing grid**: 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20 and 24 (2px to 96px). Spacing inside a component (a button's padding, the gap between an icon and its label) uses these.
- **Screen sizes**: `sm:` 640, `md:` 768, `lg:` 1024, `xl:` 1280, `2xl:` 1536. They are named by width, not device, because a laptop window can be phone-width and a phone in landscape can be tablet-width.
- **Container sizes**: `@3xs:` to `@7xl:`, for components.

### The menu

**Spacing roles**, named by how closely things belong together, so a screen reads as groups at a glance:

| Role | Between | Phone | From 640 | From 1024 |
| --- | --- | --- | --- | --- |
| `related` | Things that read as one: a label and its field, buttons in a toolbar | 8 | 8 | 8 |
| `group` | Items in a set: fields, cards; card padding | 16 | 16 | 16 |
| `section` | Sections of a page | 24 | 32 | 32 |
| `gutter` | Content and the screen edge, never thinner than a safe area | 16 | 24 | 32 |

The outer two grow with the screen. Each role is a `:root` variable (`--space-related`...) that Tailwind maps to `gap-related`, `p-group`, `py-section` and the rest; `px-gutter` is its own utility because it also respects the phone's side insets, and `pb-gutter` is its partner for things pinned to the bottom edge, such as toasts, clearing the home indicator.

**Control heights**: `h-control-xs` (28, for toolbars and dense rows), `h-control-sm` (32), `h-control-md` (40), `h-control-lg` (48), also variables.

**Content widths**: `max-w-reading` (640, long text at about 70 characters a line), `max-w-form` (480), `max-w-page` (1280).

**Regions**: `w-sidebar` (240), `w-rail` (64), `w-inspector` (320), `max-w-toast` (360), `h-header` (56), `h-tabbar` (56).

**Grids**: `grid-fill-sm`, `-md` and `-lg` fit as many columns as they can, each at least 192, 240 or 320px wide. There is no 12-column grid: apps are built from regions, not the columns of a magazine page.

### The shell across sizes

| Size | Navigation | Main | Inspector |
| --- | --- | --- | --- |
| Phone, under 768 | Bottom bar, up to five destinations; a drawer when there are more | Full width | Opens as a sheet |
| Tablet, 768 to 1023 | Rail, icons with tooltips | Gutter 24 | Opens as a sheet |
| Laptop, 1024 to 1279 | Sidebar, icons and labels | Gutter 32 | Opens as a sheet |
| Desktop, 1280 and up | Sidebar | Gutter 32 | Docked |

Regions that don't fit become overlays, using the `sheet` motion role, instead of squeezing. The shell itself will be built as a component on these foundations.

### Pages answer to the screen; components answer to their container

A card in a 240px sidebar and the same card in a wide main column need different layouts on the same screen. So components use container queries (`@container` on a parent, `@md:` on the child) and only pages and the shell use screen sizes. Rule 15 enforces it.

### Height and scrolling

- Full height is `h-dvh` or `min-h-dvh`. `h-screen` and `100vh` are wrong on phones, where the address bar makes them taller than what is visible. Rule 16 enforces it.
- One scroll area per region: the main area scrolls; header and navigation stay put.
- **Scrollbars**: `scrollbar-quiet` makes a region's scrollbar thin and faint. `scrollbar-balanced` keeps its space on both sides (`scrollbar-gutter: stable both-edges`): on Windows the scrollbar takes about 10px on the right, and the owner saw the component page as pushed left until both sides matched. It also stops content shifting when a page grows long enough to scroll. Overlay scrollbars (macOS, phones) take no space, so it changes nothing there. `SidebarInset`, the main content panel, has both.

### Touch and safe areas

- **Tap areas.** Every interactive control carries `touch-target`. On touch screens an invisible `::after` grows its tap area to at least 44px; with a mouse it is the control's own size. Controls look the same on every device. `show-touch-targets` on a container switches the touch size on and outlines every tap area inside: the component page's Tap area tool.
- **Touch is the pointer, not the width.** `--touch-target` switches on under `(pointer: coarse)`, so a touch laptop gets touch tap areas and a tablet with a trackpad does not. Text inputs use `pointer-coarse:text-label-lg`, 16px, so iPhones don't zoom in when tapped.
- **Safe areas.** `pt-safe` on headers and `pb-safe` on bottom bars keep content clear of the notch and the home indicator; `px-gutter` already respects the side insets in landscape.

### Density

Every spacing role and control height is one variable. A compact density is therefore one attribute, `data-density="compact"`, remapping those variables for a region, with no change to any component. It is not built yet: its values will be set against the first real dense screen. Touch screens stay comfortable whatever the density.

### Tuning

- A role's value or a breakpoint step: the layout `:root` and `@media` blocks in `app/globals.css`.
- A width or region: the `@theme` block in `app/globals.css`.
- Then `npm run tokens:sync`.

## 8. Radius and layers

- **Radius** is named by role, never by size: `rounded-inline` (4px), `rounded-control` (8px; it was 6px until the owner found the component page's controls too square next to round 5's), `rounded-card` (12px), `rounded-overlay` (16px), `rounded-panel` (16px, for app panels and preview stages) and `rounded-full`. Changing what a card looks like is one token, not a search-and-replace.
- **Layers** mirror elevation, so a lighter surface also stacks higher: `z-sticky`, `z-dropdown`, `z-overlay`, `z-popover`, `z-toast`, `z-tooltip`. Every overlay takes one: the sheet `z-overlay`, menus `z-popover`, toasts `z-toast`, tooltips `z-tooltip` (section 8).
- **Motion** runs on Motion (`motion`, pinned at 14.0.0), imported from `motion/react` in client files only. See section 6.

### How overlays work

Everything interactive that floats over the page, or has its own keyboard pattern, is built on Base UI (rule 20): the menu, the sheet, the tooltip, the toast and the segmented control. Base UI brings the behaviour (focus, keys, screen readers, placement, dismissal); the system keeps its API, its look and its motion.

- **Why Base UI.** The system first built this behaviour itself, on the browser's own tools: the Popover API's top layer, CSS anchor positioning with a script fallback, and native `<dialog>`. It worked, but the hard parts (submenus forgiving a diagonal, right-to-left keys, collision-aware flipping, scroll locking on every browser, screen reader quirks) are years of other people's bug reports, and the components still to come (select, combobox, date picker) are where building by hand breaks quietly. shadcn/ui made Base UI its default base in 2026. An independent review agreed (2026-10-26), at a cost of about 46 KB gzipped for the menu's share of Base UI and Floating UI.
- **Layers.** Base UI renders an overlay at the end of the page, so nothing clips it, on the system's named layers: the sheet on `z-overlay`, menus on `z-popover`, toasts on `z-toast`, tooltips on `z-tooltip`. While a sheet is open, whatever opens on top of it (a menu, a tooltip, the toast stack) renders inside the sheet's layer through `lib/overlays.ts`, which Base UI counts as part of the sheet, so it stays usable.
- **Placement.** Menus and tooltips are placed against their trigger by Base UI's positioner, `--anchor-gap` (6px) away; a submenu rises by its menu's inset and stands `--submenu-gap` (4px) clear. They flip when there's no room. `lengthOf()` reads the gap tokens in pixels, so the offsets stay tokens.
- **Base UI's setup.** `<MotionRoot>` is the app's own stacking context (`isolate`), so overlays always open above the page whatever z-index the page uses; and the theme sets `body { position: relative }` so the sheet's scrim, placed against the body, also covers the page under Safari's toolbars from iOS 26.
- **Popups move on Base UI's own marks.** Since 2026-12-05 the popups' movement is the CSS roles (`motion-reveal`, `motion-sheet`, `motion-drawer`, `motion-scrim`), switched by Base UI: `data-starting-style` for an entrance's first frame, `data-ending-style` through an exit (Base UI keeps the popup until its transitions end), `data-side` for the side it landed on, flips included, and `data-instant="delay"` for a tooltip taking over from its neighbour. Before, the system held Base UI's unmount and drove Motion by hand; that code kept breaking at the seams, so the owner chose Base UI's way, as shadcn's Base UI parts do. Motion still moves everything inside a component.
- **Tested in a real browser.** `npm run behaviour:test` drives each component on its bench in `app/test`, and the component page itself, with a real mouse and keyboard: checks covering placement, keys, focus, screen reader names, motion frame by frame, reduced motion and phones. Base UI's positioning isn't documented to the frame, so the tests are what catches an upgrade that changes it.

## 9. Icons

Icons sit beside text more than anywhere else, so they are tied to it. An icon takes its size from the line it sits on, its stroke from its size, and its colour from the text beside it. As everywhere, the values are a first pass, each in one place.

### Size

- **Beside text**, an icon has no size of its own. The `icon` utility sets it to the line height minus `--icon-inset` (4px), never under 12px: 12px beside 12/16 text, 16px beside 14/20, 20px beside 16/24, 24px beside 20/28. Every line height is on the 4px grid, so every icon size is too. This uses the CSS `lh` unit, so it is right in any text without anyone choosing a size.
- **Standing alone** (an icon-only button, an empty state), an icon takes a size from the box: `xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32, `2xl` 48. Each control height has its icon size (32 → 16, 40 → 20, 48 → 24), so icon buttons line up with text buttons.
- **Alignment**: the icon is centred on the first line of its text, so wrapped text never pulls it to the middle of the block, and it never makes a line taller. It works in a flex row and inline in a sentence.

### Stroke

**Components take icon elements**, `icon={<Download />}`, not the icon itself. Next renders components on the server by default, and Button, Menu, Segmented control and Sidebar run in the browser; React can't pass a function such as an icon from one to the other, so `icon={Download}` failed in a server component (found building the component page). An element can cross, and `<Icon>` takes either form, giving an element the same size, stroke and alignment. The old form is now a type error, so the mistake is caught before it runs. The Menu test's frozen stand-ins keep the form the models were tested on.

Lucide draws at 24px, so a smaller icon normally gets thinner lines and a larger one thicker. Instead, `<Icon>` asks Lucide for non-scaling strokes and the `icon` utility sets them to `--icon-stroke` (7.5%) of the size, between `--icon-stroke-min` (1px) and `--icon-stroke-max` (2px). Lines stay close to the text's own strokes: 1px at 12, 1.2px at 16, 1.5px at 20, 1.8px at 24, 2px from 32. A 12px icon stays crisp and a 48px one doesn't turn heavy.

### Colour

Icons are `currentColor`: they match the text beside them, so a danger menu item, a disabled row or a primary button colours its icon with no extra work. A standalone icon takes a text token (`text-fg-tertiary` for an empty state). There are no separate icon tokens: every `fg-*` token already clears 3:1, the contrast WCAG asks of an icon that carries meaning.

### The set and the details

- **Lucide only**, so every icon shares one grid, one corner style and one stroke. A custom icon is drawn on Lucide's 24px grid with round ends and joins, and goes through the same component. Logos keep their own colours and are images, not icons.
- **Direction**: `directional` flips arrows and chevrons that mean forward or back in right-to-left languages. Icons whose meaning has no direction (a clock, a search) never flip.
- **Changing state**: an icon that swaps (copy to check) fades and grows on the state timing from section 6.
- **Labels**: an icon beside text is hidden from screen readers. One that stands alone carries a `label`, or its button an `aria-label` and a tooltip.

### How icons are enforced

Rule 10: icons render only through `<Icon>`, and are never sized or stroked by hand. Size classes, `width`, `height` and `strokeWidth` on an `<Icon>` fail the check, so the size and stroke logic can't be bypassed.

## 10. Components

Each component is built only from the foundations above, with every state, and appears in the library rendered from its real source.

### Button

`components/ui/button.tsx`. The first component, and the pattern the others follow.

- **Variants**: `secondary` (the default), `primary`, `ghost` and `danger`. Secondary is the default so a primary button is always a deliberate choice; one primary per view.
- **Sizes**: the control heights, `xs` 28 (toolbars and dense rows, like round 5's tools and the Sidebar's section links; still 44px to tap on touch screens), `sm` 32, `md` 40, `lg` 48, so a button lines up with the inputs beside it. Labels use `text-label-md` (`text-label-lg` at `lg`); icons size themselves from the label (16px, 20px at `lg`), or take a standalone size when the button is icon only.
- **Shape**: `rounded-control`, 8px, matching inputs.
- **Quiet icons**: a ghost button's icons rest in the dim grey and turn white with its hover, press and open fills; its text stays white. The owner chose this on 2026-10-24 over a separate quiet variant, after the system had three looks for one small icon action (white ghost buttons, a hand-built light-grey copy button, hand-built dim-grey stage tools). GitHub's Primer does the same: its quiet button keeps a muted icon at rest and on hover. The dim grey is at least 4.72:1 on surfaces 0 to 3 and 4.33:1 on menus and toasts, above the 3:1 an icon needs. The copy button is now a ghost Button whose icon holds the copy glyph and the tick, which still crossfade.
- **States**: hover and press change the fill (the lift steps for secondary and ghost); focus draws the ring; `pressed` turns a secondary or ghost button into a toggle with the violet tint; `loading` keeps the width, shows a spinner after 150ms for at least 400ms and ignores clicks; `disabled` switches off hover, press and motion.
- **Why the colours are picked in code**: Tailwind orders `hover:` after `disabled:`, so a disabled button styled with variants would still change colour under the pointer. The component chooses its class list from its state instead, so disabled always wins.
- **Motion**: the `press` role (a 97% spring) on tap, `fade` between the label and the spinner. With reduced motion the press is colour only.
- **Behaviour**: the type defaults to `button`, so it never submits a form by accident; `href` renders a real link; `touch-target` gives every size a 44px tap area on touch screens.

### Button group

`components/ui/button-group.tsx`. Buttons that belong together, joined into one control: a split button (Copy prompt and its menu) or a few related actions. The owner asked for it while reviewing the component page, where Copy prompt and its arrow sat apart.

- **The owner's three calls** (2026-10-24, all as recommended): joined, as shadcn's ButtonGroup and GitHub's Primer do, rather than Material's 2px gap or apart; shadcn's name and shape (`<ButtonGroup>` around ordinary Buttons), because the Menu test showed models reach for shadcn's names; and a split button's arrow keeps its pressed fill while its menu is open and doesn't turn, like every menu trigger.
- **The join**: inner corners square, the shared edge drawn once, and the join a line quieter than the outline (`line-subtle`; the pressed colour on primary and danger). The owner found the first mock's join too bright: it drew both buttons' edges on top of each other, about twice as bright as one line. The `button-group` utility does the joining; Button exposes its variant as `data-variant` for the join colour.
- **Motion**: decided first. Parts press with colour only, through a context ButtonGroup sets, because a joined part that shrank would pull away from its neighbour and open a gap. A focused part draws its ring above its neighbours.
- **A disabled part** (owner's call, 2026-11-15, found drafting its page): it keeps the group's fill and edge and only its label dims, so the group stays one shape. With the Button's own grey look, primary and danger groups showed a grey block in the middle and secondary lost its edge. The dimmed labels on brand and danger are `fg-on-brand-disabled` (white at 65%) and `fg-on-danger-disabled` (ink at 55%), both about 3.3:1, above `fg-disabled`'s 3:1 floor. A part's tap area also grows only up and down, so small parts' 44px areas no longer overlap at a join.
- **Found building it**: Button had no open state, though the state table says a trigger keeps its pressed look while its menu shows. A menu's trigger (one with `aria-haspopup`) now does, hovered or not. A disclosure such as the Sidebar toggle also sets `aria-expanded` but stays at rest, and its icon stays grey.

### Kbd

`components/ui/kbd.tsx`. A key on the keyboard, in text: shortcuts in tooltips, menus, search fields and docs.

- **Look**: a quiet fill (`bg-lift-hover`) with nothing else, 20px high in every place, one size (a small size for tooltips was dropped on 2026-11-14: 20px is already small), `text-label-sm`, `rounded-inline`. Translucent, so it sits right on every surface.
- **Shortcuts**: `keys={["mod", "K"]}`, keys side by side with a small gap and no plus. Named keys show what each computer calls them: ⌘ ⇧ ⌥ ⌃ on a Mac, words elsewhere. The first render always says Ctrl, so the server and the browser agree; a Mac switches after it loads.
- **Colour**: the text inherits from what the key sits in, the same rule icons follow. Tertiary text would drop below 4.5:1 on the fill, so rule 17 keeps keys in secondary text or brighter.
- **Motion**: none. It never moves; decided at design time, as every component's motion is.
- **Accessibility**: symbols carry a hidden full name, so a screen reader says "Command K".

### Card

`components/ui/card.tsx`. A container that groups one thing; with `href`, the whole card is one link.

- **Fill**: `bg-lift`, translucent like the lift fills, so a card is one step lighter than whatever it sits on without anyone choosing a level. A solid surface colour would vanish on a panel of the same level and sink darker than a higher one. A button inside a card still steps above it, so "controls never step darker" holds by itself. On the canvas it measures 1.07:1 against its ground, the same as Affect UI's cards.
- **Look**: fill only, no edge; `rounded-card`, 16px padding, `shadow-level-1` for when the shadow channel is on. `CardTitle` and `CardDescription` cover the common case; anything else goes inside as it is.
- **As a link**: hover steps the fill to `lift-hover`, press to `lift-pressed`, through `transition-state`. Only colour changes: pressing to 97% is for things that act as buttons.
- **One link**: a link card can't hold other links or buttons (rule 18), because one link can't contain another. A card with actions is a plain card.

### Breadcrumb

`components/ui/breadcrumb.tsx`. The trail above a page's title.

- **One component, from data**: `items`, top level first. The markup comes with it: a labelled navigation landmark, an ordered list, separators hidden from screen readers, and the last item marked as the current page. Nothing about it can be put together wrongly, so it needs no rule of its own.
- **Look**: `text-body-sm`, slash separators in `fg-disabled`. Links in tertiary text and the current page one step brighter in secondary, quieter than the title below it, which already says where you are.
- **Narrow**: in a container narrower than `@md`, the trail becomes one "← parent" link. It answers to its container, not the screen.
- **Long trails** wrap for now. Once the Menu exists, more than four levels keep the first and last two and fold the rest into "…".
- **Motion**: colour only on link hover, through `transition-state`.

### Table

`components/ui/table.tsx`. Rows of facts to read across, built like HTML so AI tools write it from memory.

- **Frame**: a hairline frame with `rounded-card` corners, the header on a faint `bg-lift` band, hairline dividers between body rows, no stripes.
- **Text**: cells in `text-body-sm`; header labels in `text-label-sm` and secondary text, because tertiary falls below 4.5:1 on the band from surface 3 up. Cells are 16px by 12px, so a one-line row is 44px. Cells in a row sit on their first line's baseline, not their top edge, so a name in 14px code, a type in 12px code, a key and a sentence read as one line (the component page's API table had them up to 3px apart).
- **No hover**: rows don't respond to the pointer, because clicking them does nothing. Sorting, selecting and paging belong to a data table, later.
- **Narrow**: it never squeezes below the form width (480px); in a narrower space it scrolls sideways inside its frame, never the page.
- **Names**: every table has a caption or a label (rule 19). Header cells set their own `scope`.
- **Motion**: none.

### Segmented control

`components/ui/segmented-control.tsx`. One choice out of a few, all visible at once. The first component that moves.

- **Look**: a `bg-lift` track with the chosen option on a raised pill: `lift-pressed`, a hairline edge and `shadow-level-1`. Translucent, so it works on every surface; the pill stands 1.26–1.33:1 above the track. Unselected labels are secondary text, because tertiary falls below 4.5:1 on the track from surface 3 up.
- **Motion, decided first**: the pill is one shape that travels to the new choice with a shared layout animation on `motionRole.layout`, the role written for "a highlight travelling between options". Labels change colour through `transition-state`. With reduced motion the pill jumps and the colours still fade.
- **Behaviour**: a radio group, on Base UI's RadioGroup. Tab lands on the chosen option; the arrow keys move and choose, wrapping round and skipping disabled options.
- **Sizes**: the control heights, 32, 40 and 48, with the button's label sizes, so it lines up beside a button and an input. The track and the pill both use `rounded-control` (8px): nested at the smaller `rounded-inline` the pill looked boxy, and the owner preferred the rounder pill of the round 5 dock. An icon or a single letter (S, M, L) sits in a square option; words keep the button's side padding. `plain` drops the track inside a toolbar, where a grey track on a grey bar was one box too many (the owner's call on the component page's dock); its options light up on hover instead.

### Text field

`components/ui/input.tsx` and `components/ui/field.tsx`. One line of text, with its label, hint and errors. Built first among the inputs because the agent tests found plain inputs the one gap the AGENTS.md note left.

- **API, decided by an agent test**: shadcn's names, `Field`, `FieldLabel`, `FieldDescription`, `FieldError` and `Input`, against one `TextField` with props. Both were right in 48 of 48 runs with their guides (`evals/agents/field-api`); bare, 40 and 43 of 48, no real difference. The parts won on the system's own grounds: one Field family will label every control to come (textarea, select, checkbox, switch), and the names are the ones agents know.
- **Look, the owner's choices**: the label above (never floating), a solid `surface-2` fill with the `line-strong` edge, which the tokens reserved for inputs (3:1, so the field can be found by its edge alone), brightening to `line-strong-hover` under the pointer. Disabled and read-only are see-through with a `line-default` edge. What's typed is `text-body-sm` at 400, a step quieter than the label; 16px on touch screens. Optional fields are marked "(optional)", required ones aren't. The error sits under the field with an icon, and the hint stays above it, because the hint is often what fixes the error.
- **Focus**: a text field shows focus on every click, not only from the keyboard, so its ring is drawn tight on the edge (`field-frame`: 2px, no gap) rather than 2px out like a button's. On an invalid field the ring turns the danger colour: the owner rejected a violet ring against a red edge, and a soft glow measured 1.7:1, below the ring's 3:1.
- **Motion, decided first**: colours through `transition-state`; the ring is instant; no floating label and no shake. An error arrives on the new `message` role: its space opens on the layout spring, then the words slide 4px down from the field and fade in, 100ms behind. Leaving, the words fade, then the space closes around them, and only then do they unmount, so the space shrinks smoothly. The owner rejected a first version that uncovered the words by opening a clipping box. With reduced motion the space opens and closes at once and the words only fade.
- **Behaviour**: Base UI's Field ties the label, hint and error to the control and checks it. The system's Field checks on leaving the field, then as it's typed in once an error shows, so an error clears the moment it's fixed. A FieldError with no `match` covers any failure no other FieldError names, and the Field's `invalid`. Submitting a plain `<form>` shows the fields' own errors instead of the browser's bubble and focuses the first field that fails: the Input handles the browser's `invalid` event.
- **Inside**: an icon, text before or after (`prefix`, `suffix`), and one action at the end, a ghost xs Button; a password field brings its own show and hide. Autofill keeps the field's own fill.

### Tooltip

`components/ui/tooltip.tsx`. A short label for a control, shown on hover or keyboard focus: what it does, and its shortcut. The first overlay. Built on Base UI's Tooltip, with `<MotionRoot>` grouping every tooltip on the page.

- **Look**: dark, `bg-surface-4` with a hairline edge and `shadow-level-4`, `text-caption` in default text (13.0:1 or more), `rounded-inline`, 4 by 8px padding, wrapping at 240px. No arrow: the gap and the entrance already say which control it belongs to. A shortcut shows as a small (16px) Kbd after the text.
- **Timing**: it waits 400ms (`timing.tooltipShow`) before showing, so passing over controls doesn't flash labels, and hides at once. Within 300ms (`timing.tooltipSkip`) of one closing, the next shows at once with no entrance, so running along a toolbar reads as one label moving.
- **Motion, decided first**: it enters on the reveal role, fading in as it grows from 96% and 4px toward its trigger, from whichever side it landed on, and fades out; taking over from a neighbour it's just there. The role runs in CSS on Base UI's marks, and the tooltip stays in the page while closed, so its trigger's description is always there to read. With reduced motion it fades in place.
- **WCAG 1.4.13**: Esc closes it without moving the pointer or focus; the pointer can cross onto it without it closing; it stays while hovered or focused.
- **Touch**: never. Touch has no hover, and a tooltip on tap would get in the way of the tap itself, so nothing may live only in a tooltip.
- **Screen readers**: the trigger is described by it, unless the tooltip only repeats the trigger's own label, which would be read twice.
- **API**: a wrapper around one trigger, `<Tooltip content="Copy" shortcut={["mod", "C"]}><Button … /></Tooltip>`, so the label sits next to the control it names.

### Toast

`components/ui/toast.tsx`. A short message that arrives on its own, says what just happened, and leaves. The first component whose motion isn't started by the person looking at it.

- **API**: Sonner's shape, our own code: `<Toaster />` once in the root layout, `toast("Saved")` from anywhere, with `.success`, `.warning`, `.error` and `.dismiss`. AI tools write `toast()` from memory, and owning it keeps its motion on the system's roles rather than a package's CSS.
- **Motion, decided first**: a toast rises from the bottom edge on the notify role. The others step back as one on the layout role, 12px up and 5% smaller each, so the newest is in front: a deck. Pointing at it or focusing it fans it out into a list 8px apart. Leaving, it fades as it drifts 24px back toward its edge and the rest close the gap. It can be swiped (or dragged) away: past 45px or flicked it carries on off the edge, otherwise it springs back. With reduced motion, toasts fade in place and the stack's moves happen at once.
- **How long it stays**: by what it holds. 5s for a plain message, 10s with an action, and an error stays until closed. Every timer pauses on hover, focus and while the page is hidden. This follows WCAG 2.2.1: a message may leave by itself when the same thing can be found another way, so an action in a toast must be possible elsewhere too.
- **Look**: neutral, on the popover surface (`bg-surface-4`, hairline, `shadow-level-4`, `rounded-card`), with only an icon in an intent colour to say what kind it is, so the corner doesn't light up. The action and close sit together as small ghost buttons, and the intent icon both centre on the toast's height; the text reads from the top. Corners nest: 12 outside, a 6px inset, 6 on the buttons; one line is 44px. The intent icons measure 6.3:1 or more on surface 4, now a contrast check of its own.
- **Where**: bottom right at the page gutter on `z-toast`, 360px wide; full width on phones. Three shown, the rest wait behind. Built on Base UI's Toast, which keeps the list behind `toast()`, the timers and their pausing, the limit and the announcements; the deck and every movement are the system's, on Motion. Base UI's own swipe is off: the swipe is Motion's drag.
- **Screen readers and keys**: a polite live region; errors are read out at once. Focus never jumps to a toast; F8 (or Base UI's F6) moves to the newest, Esc closes the focused one, and focus moves to the next toast or back to where it was.
- **Modal dialogs**: while one is open the page behind can't be used, so the stack renders inside the sheet's layer and moves out of its way (see Sheet).

### Menu

`components/ui/dropdown-menu.tsx`. A list of actions or choices that opens from one Button.

- **How it's written, decided by test**: shadcn's part names (`DropdownMenu`, `…Trigger`, `…Content`, `…Item`, `…CheckboxItem`, `…RadioGroup`, `…Sub` and the rest), with item details in the system's own words: `icon`, `shortcut` (keys as for Kbd) and `variant="danger"`. Three ways of writing it were tested (`evals/`): with the docs, Gemini, GPT and Claude Haiku wrote all three perfectly; without the docs, all three reached for shadcn's names, and their answers came far closer to working with these names (4 type errors) than with short ones (17).
- **Motion, decided first**: it grows out of its trigger on the reveal role, from whichever side it lands on, and fades out, whatever closed it (Base UI marks Esc and a click outside as instant; the system still fades). The highlight is on at once, not faded, because a fading highlight leaves a trail of half-lit items behind a fast hand. Choosing uses press: the item takes the pressed colour while held, and the menu closes the moment it's released. Five ways of confirming a choice were compared live, and press was chosen. A submenu opens after 100ms of pointing and closes 150ms after the pointer settles elsewhere, so the pointer can cut across on its way to it.
- **Behaviour**: the WAI-ARIA menu button pattern. Arrows move and wrap, Home and End jump, letters type ahead, → and ← open and close submenus, Esc closes a level and returns focus, Tab closes everything. Disabled items can be reached but not chosen. Ticks and radios stay open when changed with a click or Space, and close with Enter.
- **Look**: the popover surface with a 6px inset; items 32px on every screen with `rounded-control` (they grew to 44px on touch until 2026-12-04, when the owner chose shadcn's way: rows stay 32px, above Apple's 28pt minimum, and the whole row is the tap area). A chosen tick or radio item shows a tick at the row's end (a dot on the left until 2026-10-24: the space it kept on every row left a gap between the menu's edge and its labels, which the owner found odd). Danger items in danger text on `danger-subtle`. Labels in secondary text. 192 to 320px wide.
- **Descriptions**: any item can take a `description`, a `text-caption` line under its label in secondary text: what it does, or why it's disabled (round 5's state menu said "Secondary and ghost only" under Selected; the first build dropped it because the Menu couldn't, and the owner caught it). It is the item's `aria-describedby`, not part of its name, and stays readable when the item is disabled. Secondary rather than tertiary text, because tertiary is below 4.5:1 on the popover surface.
- **Links**: an item with `href` is a real link (Base UI's `Menu.LinkItem`), so it can be opened in a new tab or copied, and `target="_blank"` opens it in one. It closes the menu like any item. Added for the component page's View as Markdown, which opens the guide file, as shadcn's does. A disabled one is drawn as a plain disabled item, because Base UI's link can't be disabled.
- **Overlay**: built on Base UI's Menu, which does the keys, focus, type-ahead, the forgiving path into a submenu and placement. It isn't modal: the page stays usable, and a click outside closes the menu and lands where it was aimed.

### Sheet

`components/ui/sheet.tsx`. A panel that slides in from the edge of the screen for a task that needs room. The last overlay, so it settles how overlays stack.

- **Flush by default**: against its edge, square corners, `bg-surface-1` with a hairline and `shadow-level-3`. Level 1, the panels' own colour, rather than level 3 (owner, 2026-10-29): level 3 read grey, and over the dimmed page level 1 still stands 6.2 OKLab points clear, with the hairline marking its edge. The shadow stays at level 3, because the sheet is still the nearest thing on screen. Floating sheets, inset from the edges with every corner rounded, are a treatment for morph; the base system is the plainest correct version. On phones it's always a bottom sheet, its top corners rounded, stopping a header's height short of the top, with a handle.
- **Motion, decided first**: the existing `sheet` role slides it in from its edge on a spring while the `scrim` fades in; it leaves quicker than it came. The content arrives all at once, because people act on a sheet straight away. The scrim clears with the sheet, not before it (the owner's call, 2026-12-05). On phones it's Base UI's Drawer: swiped down from its handle, it follows the finger and the scrim clears with it; past half its height, or flicked, it closes, otherwise it springs back (Base UI's rule, as shadcn ships it). Reduced motion fades it in place.
- **Modal, on Base UI's Dialog**: it keeps focus inside, hides the page from screen readers, and closes on Esc or a press on the dimmed page, holding the sheet until its exit has played. The sheet locks the page's scroll itself (`modal="trap-focus"`): Base UI's lock keeps the scrollbar's space, and on Windows that leaves a strip at the screen's edge that neither the panel nor the scrim can cover; the sheet's own lock hides the scrollbar and pads the body by its width, so the page doesn't shift (the owner's call, 2026-12-05). Focus goes to the first field or control, or to the sheet itself when opened by touch so no keyboard springs up, and returns to the trigger on closing. On phones the sheet is Base UI's Drawer, with its swipe, its thresholds and its touch scroll lock; the handle is a strip above the scrolling body, because a drag that starts inside what scrolls scrolls it.
- **How overlays stack**: menus and tooltips opened inside a sheet are part of it and open after it, so they sit above it. Toasts would be blocked behind it, so while it's open the stack renders inside its layer, which Base UI counts as part of the sheet (`lib/overlays.ts` keeps the open modals), and moves out of its way: to the bottom left beside a right-hand sheet, to the top of the screen above a bottom sheet.
- **Names**: shadcn's parts (Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose), with `side` and `size` in the system's words. Measured for the Menu, inferred for the Sheet: agents follow the docs whichever names are used, and reach for shadcn's without them.

### Code block

`components/ui/code-block.tsx` and its browser half, `code-block-frame.tsx`; `install-command.tsx` and `install-command-frame.tsx`; `command-line.tsx`; `code.tsx`. Code people read and copy, as four components that share the copy button (`copy-button.tsx`), the highlighter (`lib/highlight.ts`) and the reader's package manager (`lib/package-manager.ts`).

- **Coloured on the server.** Shiki 4.5 turns code into coloured HTML on the server, so none of its grammars or its regex engine reach the browser. Its CSS-variables theme leaves every colour to the system: the `code-body` utility maps Shiki's variables onto the `--code-*` tokens. Restrained, as agreed: violet keywords, green strings, yellow constants, the rest neutral. Comments moved from tertiary text (`neutral-450`) to `neutral-400` when the contrast check measured 4.26:1 for them on a code block over surface 3; every syntax colour now clears 4.5:1 (worst 5.35:1) over the recess and surfaces 0 to 3.
- **Four components, split by what they are** (owner, 2026-11-18): it began as one CodeBlock with a one-line form (`line`), install commands (`commands`) and `Code` beside it, but the forms shared almost nothing: a card with a header and a fold, a 32px pill, and a switcher. Several props did nothing in some forms, so no control could sit beside Form on its stage without greyed-out choices, and the install switch was content, not a look. Now each does one thing and has its own page and stage. `<CodeBlock code lang title highlight lineNumbers peek>`: code to read; its stage docks Line numbers, with copy and Show all live. `<InstallCommand commands>`: the command for each package manager; no dock, all live, with the width tool. `<CommandLine command label hint>`: one command on a line; its stage docks Label, with the hint and copy live. `<Code tone>`: a lozenge for a piece of code in a sentence or a table cell, Kbd's shape (a quiet fill, 4px corners, 20px), with a `tone` for an API table's types and values (brand) and defaults (secondary); its stage docks Tone. The component page uses all four, so the page and the system draw code the same way. CodeBlock and InstallCommand are async server components; their headers, copying, the fold and the switch are small client components they render.
- **Where the switch sits** (owner, 2026-11-19): in the Install command's header, with "Terminal" kept on the left, as before the split. Round 2 drew it above a one-line command too (A) and as the whole header (B); round 3 drew both into the component page's install step. The owner kept "Terminal", because it says where the command goes.
- **Long code peeks**: more than 16 lines show 12, fading at the foot with a mask (so it works on any surface) that's gone before the "Show all N lines" button at the foot. Opening springs on `layout`; once open it stays open and focus moves to copy. The body is a plain element, so once the spring settles React's style takes over again.
- **Attached under a preview** (`attached`): round 5's design for the component page's stage. No header; the copy button floats; the code folds to 128px behind a fade into the solid surface it sits on, with "View code" in the middle on a solid plate. The owner chose (2026-10-24) one design for code blocks, with the button at the foot, and kept the centred button only for attached code: on a see-through code block a centred button needs the code gone before it, leaving two or three readable lines, while attached code sits on a solid surface the fade can blend into. Both stay open once opened (Show less was dropped).
- **Copying**: the icon crossfades to a tick on `fade`, the same crossfade as everywhere else, and back after `timing.copied`; "Copied" goes to a polite live region.
- **Package managers**: pnpm, npm, yarn, bun on a plain Segmented control in the Install command's header. The choice is shared by every Install command and Command line on the page through a small store (`lib/package-manager.ts`), and kept in `localStorage`; the server renders pnpm. A Command line given `commands` follows it without a switch of its own: the component page's Install line at the top follows the choice made in its Installation section.
- **Next's cache components**: Shiki's tokenizer reads `Date.now()` to stop runaway grammars, and a prerender with `cacheComponents` refuses a clock read outside a cache. Putting `"use cache"` inside the component would fix it, but Next's compiler refuses `"use cache"` in any app that hasn't turned `cacheComponents` on (checked in its compiler), so the component would break those apps. Instead it stays plain, and pages that use `cacheComponents` render code blocks inside a `"use cache"` scope. Highlighting is deterministic, so caching it costs nothing.

### Sidebar

`components/ui/sidebar.tsx`. The app's main navigation, and the component page's. The look came from the round 5 shell: on the canvas, items in secondary text, the current page on a lift fill, content on a raised panel beside it.

- **The owner's four calls**: the current page on a fill (not an edge or a brand tint); its fill first slid from page to page, as "hand-offs travel" says (Material grows it in place, shadcn moves it instantly), but sliding from a group down to the footer crossed empty space, so since 2026-12-04 it crossfades; collapsing to the rail by choice, with a trigger and Ctrl B, remembered, since Apple and Material both advise against hiding navigation by default; shadcn's part names.
- **The fill crossfades.** It fades out on the page you left and in on the one you chose, on the fade role; a page arrives with its fill already there. Pages under a place (`SidebarMenuSub`) were taken out on 2026-12-04 until they're designed.
- **The app's own links.** Every component renders a plain `<a>`. In Next that reloads the page, the sidebar is rebuilt, and nothing can move. shadcn solves it with `asChild` on each item; the system has no `asChild` (the Menu test showed models adding it from memory), so the provider takes the link component once: `<SidebarProvider link={Link}>`. The components still import nothing from Next.
- **Collapsing keeps everything mounted.** Rail tooltips are always there, switched off while labels show (Tooltip gained `disabled`), so collapsing doesn't rebuild the items: labels fade, and focus stays put. Icons sit 24px in, centred in the 64px rail, so they don't move. A sidebar that hides instead (`offcanvas`, the component page's) moves its content out whole: it keeps its width and slides out with the edge, clipped by it, because squeezing it made labels truncate, the sections vanish and the highlight shrink to a stub (seen frame by frame in the first version). It doesn't fade: a fade outran the slide and the content was gone before it moved (2026-12-04). One spring drives the width and the slide, so they can't drift a frame apart. On tablets an app that controls `open` sets it there too.
- **The footer's line only when it's needed** (2026-12-04): with every place in view, the space above the footer separates it; the hairline fades in only while places are scrolled under it.
- **Remembered like shadcn**: the `sidebar_state` cookie, which a server can read and pass as `defaultOpen` so a remembered rail doesn't flash wide.
- **Screens**: the layout foundation's shell, read in JavaScript the way the Sheet reads phones: the sidebar from `lg`, the rail on tablets, a bottom sheet on phones. The sheet focuses the current page, which showed that the Sheet's "an `autoFocus` element wins" never worked: React's `autoFocus` fires when the content mounts, while the sheet is still closed, and leaves no attribute. The Sheet now honours `data-autofocus`.
- **The page's sections**: `SidebarSections` lists them under the current page; a line follows the one in view as any area scrolls. On a page load it's already open; after navigating, it grows open.
- **Tested in a real browser.** The app's browser pane draws no frames while hidden, which stalls Motion and the browser's own animations. The motion was checked in headless Edge driven over the DevTools protocol, with and without reduced motion.

## 11. The twenty-four rules

`npm run rules:check` enforces these on every file and fails on a violation.

1. No pure black.
2. Shadows only through the depth channel; no rings.
3. Semantic tokens only: no hex, no color functions, no arbitrary colors, no Tailwind palette colors.
4. One file per component; components import only React (and react-dom for portals), Lucide, Motion, `cn`, the motion roles, the anchor and overlays helpers, Shiki (for the code block), Base UI (for the behaviour of interactive parts) and other components.
5. Dark only: no `dark:` variants.
6. Real controls: no clickable `<div>` or `<span>`.
7. Spacing by role (`related`, `group`, `section`, `gutter`, `safe`) or on the 4px grid steps.
8. Radius by role.
9. Layers by name.
10. Icons only through `Icon`, or handed to a component as an element, never sized or stroked by hand.
11. A color token goes with the utilities of its role.
12. Type: roles in components, primitives allowed in product code, never arbitrary.
13. Motion: roles in components (`motionRole`, `transition-state`, the two loops), the box allowed in product code (`duration-150`, `ease-out`, `spring(300)`), never made-up timing or hand-set spring physics.
14. Motion stays cheap and accessible: no `transition-all` or arbitrary transition lists, no `motion-safe:` or `motion-reduce:` variants, no `MotionConfig` outside `<MotionRoot>`, and the root layout renders `<MotionRoot>`.
15. Components respond to their container, never the screen: no screen-size variants in `components/ui`.
16. Sizes from the system: no `h-screen`, `vh` or `vw`, and no arbitrary widths, heights or offsets; percentages are allowed.
17. Keys stay readable: no `<Kbd>` inside tertiary or disabled text.
18. A link card holds no other links or buttons.
19. Every table has a caption or a label.
20. Interactive patterns come from Base UI: an ARIA widget role or an overlay of its own means the component is built on its Base UI part. The owner's call (2026-10-26): every interactive component, with no exceptions, so the system never has two ways of doing the same thing.
21. Product UI uses the system's component, not the raw element it replaces: no raw `<table>` where the project has the Table, and no raw text `<input>` where it has the Input. The owner's call (2026-11-05), from the agent tests: a raw table, or a hand-styled input, was the mistake every round turned up, and no rule caught it. Only where the component is installed, so a project without it may still write the element, and only elements a component covers whole: checkboxes, radios and file inputs have none yet. Answers in the AI tests are held only to the components their project had.
22. A system component's className is for placement, never its look: no colour, edge, corner, padding, height, type or shadow classes on a component from the ui folder in product code, and no width on a control that sizes to its label. Its props are how to change it (`variant`, `size`, `fullWidth`, `reserve`). Table cells may also take widths, alignment and secondary text, and the Sidebar's scrolling region takes top padding to line up with the page. Every guide names it in its Rules. Added 2026-11-13, when the component page itself was found restyling two Buttons.
23. One primary button per view, read per component: a second always-shown primary, or one in a list, is a problem; a split button counts once, and a primary in one branch of a choice stands in for the other.
24. Navigation is a link: a click or menu choice that only navigates (`router.push`, `navigate`, `location.assign`, `location.href =`) gives the element `href` instead.

Rules 22 to 24 read the JSX with TypeScript's parser, as 17 to 19 do.

## 12. The checks

| Command | What it proves |
| --- | --- |
| `npm run check` | Typecheck, lint, the rules and the tokens in one command; also that the generated docs data and AI guides are fresh, that each registry item installed on its own brings everything it imports, each package pinned to the exact version tested here, that each guide ships as one of its component's ui files (so it lands beside it), that no doc or guide shows an install command but the system's own, and that every doc counting the rules agrees with llms.txt. |
| `npm run rules:check` | The twenty-four rules, on every file. The rules are `cli/rules.mjs`, the engine `npx morph-ds check` runs in people's projects, so the two can't drift apart. |
| `npm run tokens:check` | The registry's theme and `lib/motion-tokens.ts` match `globals.css`; every color pair clears its threshold on every surface; the type tokens are on the grid and complete. |
| `npm run classes:check` | After `npx next build`: every token class used in the code exists in the built CSS, and no class is a misspelled token. Tailwind otherwise drops unknown classes without an error. |
| `npm run registry:build` | Regenerates the theme item and the motion tokens, and builds the installable registry files, each file that holds TypeScript with its JavaScript copy beside it, then copies the built registry into the morph-ds package (`cli/registry`), so the command carries the version it was built with. |
| `npm run registry:test` | First, that every JavaScript copy in `public/r` is there and fresh. Then installs every component into six blank projects side by side: with morph-ds into a plain project, a T3 app (`~/` aliases, a src folder), a Vite-style app with folders of its own (its paths in a referenced tsconfig's base), a monorepo (run in the app; the components go to the ui package) and a JavaScript project (`"tsx": false`, a jsconfig.json, no TypeScript), and with the pinned shadcn CLI into a plain one, since the registry still works with it. Proves each: every file lands in the project's own folder for its kind, as it is here (in the JavaScript project, as its JavaScript copy) but for its imports, which go through the project's aliases; the packages land, exactly pinned, in the package the files went to; the project type-checks; and every token class builds; and AGENTS.md holds morph-ds's note for that project (after the project's own text, in the T3 app), or, not asked for, doesn't exist. The JavaScript project has no types to check, so other tools prove it instead of Babel, which made it: TypeScript finds nothing in its files or its guide's examples that only TypeScript allows, and every module, compiled for Node, links and runs, and the Button renders. It also tries morph-ds on wrong input (a misspelt option, a registry that answers with a web page, a file aimed outside the project, a kind of file it doesn't place, a registry with no JavaScript copies), on projects it can't serve (a Tailwind prefix, no tsconfig, jsconfig or alias, a workspace package with no components.json), on settings it must read right (the registry as `{ url }`, a root alias with no components.json, two paths matching one alias, a jsconfig.json alone or `"tsx"` deciding the language), on stylesheets it must not disturb, and on the AGENTS.md note (no one to ask; yes, Enter and no at the question; a note already there updated in place with the file's line endings kept; a CLAUDE.md, or .claude/CLAUDE.md, that gets one import of it, its own text kept, and is left alone when the answer is no; `--no-agents-md`; no second question once set up), on the registry morph-ds carries (the one built here, file for file, and what `add` uses when nothing names another) and on `info --json`. It runs `morph-ds mcp` in each project morph-ds set up, as a host would: its five tools are read-only and listed; `project_info` and `check` are what `info --json` and `check --json` say; `get_guides` hands over the very guide beside the Button, just the sections asked for, a recipe's guide, and the Sheet for "drawer", saying so; `find_components` puts the Sheet added here first for "drawer"; `add_command` gives the command and says what's already added and what's planned; and nothing but its answers reaches stdout. Then the MCP before there's a project (it finds, serves the registry's guides and the command, and says what it can't do), in a JavaScript project (guides with JavaScript examples), started with `--registry` in a pnpm project (it reads that registry, and the command names it and runs with `pnpm dlx`), and the protocol's mistakes (an unknown method or tool, wrong arguments, a line that isn't JSON, an older or unknown protocol version). `-- --cli <version>` tries a new shadcn release before moving the pin. |
| `npm run registry:faults` | Proves the install checks still catch what they were built for: 64 faults, one at a time, each of which must fail its check with the words that say why. About half an hour; run it when morph-ds, its JavaScript converter or `registry:test` change. |
| `npm run behaviour:test` | After `npx next build`: every component's behaviour in a real browser, on its bench in `app/test`, on the component page, and every recipe on its page in `app/recipes`: keys, focus, placement, screen reader names, motion frame by frame, phones. |
| `npm run guides:build` | Regenerates each component's AI guide (`public/guides`) from its code and write-up, and their list in llms.txt; type-checks and rule-checks the guides' examples. Writes the version stamp a guide shares with its component, and the comment at the top of each component that names its guide (`cli/stamp.mjs`): run it after changing a component. Every guide has the same ten sections, in the same order, under the same headings (`cli/guide-sections.mjs`), so a link to one always lands; the build fails on one that would be empty. It also writes the catalogue, `public/r/catalog.json`, and fails on a write-up without other names, jobs or versions, versions out of order, something planned that `lib/planned.ts` doesn't hold, a colour pair under the contrast its guide claims, or motion that doesn't match its write-up: each motion line names its role (a `motionRole`, `state` for `transition-state`, `spin` or `pulse` for the two loops, `none`, or `<Component>'s` for motion a part it's built from brings), and the roles a component's own files move on must be exactly the ones its write-up names. |
| `npm run library:build` | Runs a production build, then builds the library page, `public/library.html`, from the code: the tokens and utilities from `globals.css`, the motion roles from `lib/motion.ts`, the rules from `llms.txt`, each component rendered from its source with the production stylesheet (every state held still), and the results of the contrast, type and rule checks. It is generated, so it is not committed; `next dev` serves it at `/library.html`. |

The rules, type and class checks have each been run against deliberately broken code to prove they catch what they should; a check that has never failed has never been tested. The install checks prove themselves with one command, `npm run registry:faults` (about ten minutes; run it when morph-ds, its JavaScript converter or `registry:test` change). It writes 59 faults one at a time into morph-ds, the converter, the built registry or the docs (aliases, tsconfig `extends` and `references`, monorepos, packages, JavaScript projects and their copies, the converter's own check, all-or-nothing writes, the check's own failing, what it leaves out, the JSX it reads, the components it holds a project to and a guide whose stamp doesn't match its component, a component edited since it was added that the check doesn't notice, a CLAUDE.md that never imports the note, a second install command in the docs, and the MCP: a carried registry without the recipes, a line on stdout that isn't an answer, its own protocol version over the client's, the registry's guide handed over when one is beside the component, TypeScript examples for a JavaScript project, another name not found, search not saying what's added, the add command ignoring the package manager or the registry it was started with, and its check hiding what stops it), runs the check that should catch each, and requires that check to fail with the words that say why. It runs the checks clean first, puts every file back after each fault, and fails on a fault whose code has since changed, until that fault is brought up to date.

What the checks don't cover yet, and when they will:

- **Every component rendered as JavaScript.** The JavaScript project renders only the Button; the other components are loaded, not drawn. Each one's usage example renders there too as it gets one, with the other component pages.
- **AI agents in a JavaScript project.** The evals run in TypeScript apps. A JavaScript version of the Button tests comes with the next eval round.
- **Real starters, every package manager, every system.** The test projects copy how T3, Vite and shadcn's monorepo template are set up, and run on Windows with npm. Before morph-ds is published: create-next-app and Vite (each in TypeScript and JavaScript), create-t3-app and shadcn's monorepo template, each built and run, with npm, pnpm, yarn and bun, from the packed package, and on macOS and Linux too.
- **The MCP in other hosts, and on harder jobs.** `registry:test` speaks the protocol to it as a host would, and one agent round has used it in Claude Code (`evals/agents/mcp`, 2026-11-06: 180 runs, three models, four jobs whose component wasn't in the project yet or isn't built). Every run was right in every set-up, with the note alone too, so on these jobs it changes the route, not the result: with it, every run found the component through `find_components` and finished about a fifth faster; without it, agents found it with `npx morph-ds list` or by guessing its name. shadcn's skill and MCP, installed beside it, went unused in all 72 runs that had them. Cursor, Codex and VS Code haven't been tried, and jobs hard enough to separate the set-ups (whole screens, written by someone outside the project) are still to come.
- **Recipes in JavaScript.** A recipe's code is TypeScript; a JavaScript project gets it as it is, through the MCP or the page.
- **A real screen reader and a real iPhone.** The behaviour tests check names, roles and phone sizes in a headless browser; neither has been tried for real.
