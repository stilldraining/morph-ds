# morph-ds

Agent UI components for React 19, TypeScript and Tailwind CSS v4, installed with the system's own command, `npx morph-ds add <name>`. Each component is one `.tsx` file (`.jsx` in a JavaScript project) that consumers own after install.

**Status:** the foundations are complete: color and depth (primitives, semantic tokens and a switchable shadow channel), type, spacing, radius, layering, motion and icons, plus the `cn` helper, the registry theme and the checks that enforce them. Thirteen components are built on them; the interactive ones (menu, sheet, tooltip, toast, segmented control) are built on [Base UI](https://base-ui.com), with the system's own API, look and motion. Nothing is hosted or published.

The system is dark only. Depth comes from surface lightness first: the closer a surface is to you, the lighter it is. A shadow channel, tuned for dark, can be switched on with `data-depth="shadow"`. The token reference, the component list and the rules for AI coding agents live in [`public/llms.txt`](public/llms.txt), which is also served at `/llms.txt`.

## Develop

```bash
npm run dev             # showcase at http://localhost:3000
npm run check           # typecheck, lint, rules, tokens, and the docs data and guides
npm run registry:build  # regenerate the theme item, then build public/r/*.json, with JavaScript copies
npx next build          # production build of the showcase
npm run registry:test   # install every component into blank projects of each kind, and prove each works
npm run behaviour:test  # after a build: every component's behaviour in a real browser
```

| Script | What it does |
| --- | --- |
| `tokens:sync` | Regenerates the `theme` item in `registry.json` from `app/globals.css`. `registry:build` runs it for you. |
| `tokens:check` | Fails if `registry.json` is stale, if any color pair misses its WCAG threshold on the neutral or the violet-tinted surfaces, or if a type size is off the 4px grid or a type role points at a token that does not exist. |
| `rules:check` | Fails on pure black, shadows outside the depth channel, rings, raw or arbitrary colors, color tokens used with the wrong kind of utility, `dark:` variants, clickable `<div>`s, disallowed imports (including `framer-motion`, and `motion/react` outside a `"use client"` file), off-grid spacing, size-named radius, z-index numbers, icons not rendered through `<Icon>`, type outside the rules (components use roles only; nobody uses Tailwind's sizes or arbitrary values), an interactive pattern not built on Base UI, a raw `<table>` or text `<input>` in product code where the system has the component, a system component restyled through its className, a second primary button in a view, and navigation done by a click handler instead of a link. The full list is the twenty-four rules in `public/llms.txt`. |
| `classes:check` | After `npx next build`, fails if a token class used in source is missing from the built CSS, or looks like a misspelled token name. Tailwind otherwise drops unknown classes without an error. |
| `typecheck` | Runs `next typegen` first, so it works on a fresh clone. |
| `registry:test` | Installs every component into blank projects, side by side: with morph-ds into a plain project, a T3 app, an app with folders of its own, a monorepo and a JavaScript project, and with the pinned shadcn CLI into a plain one. Proves each: every file in the project's own folders with its imports through the project's aliases, the packages in the right package.json, type-checks (in the JavaScript project: plain JavaScript that links and runs, and the Button renders), every token class builds, and AGENTS.md has morph-ds's note where it was asked for. Fails first if a JavaScript copy in `public/r` is missing or stale. Also tries morph-ds on wrong input and on projects it can't serve. |
| `registry:faults` | Proves the install checks still catch what they were built for: 64 faults written one at a time into morph-ds, its JavaScript converter, the built registry or the docs, each of which must fail its check with the words that say why. About half an hour; run it when morph-ds, its converter or `registry:test` change. `-- <word>` runs only the faults whose names hold it. |
| `morph-ds` | Runs the system's own install command from this repository: `npm run morph-ds -- add button --cwd ../my-app`. |
| `behaviour:test` | After `npx next build`, drives every component in a real browser on its bench in `app/test`, the component page, and every recipe on its page in `app/recipes`, and fails on any broken expectation. |
| `guides:build` | Regenerates the components' AI guides (`public/guides`) from their code, and their list in llms.txt. |

## Layout

| Path | What it is |
| --- | --- |
| `app/globals.css` | The tokens: color primitives and semantic colors, the shadow channel, type primitives and roles, spacing, radius, layers and transitions. The one place to edit them. |
| `registry.json` | Registry items. The `theme` item is generated from `globals.css`; edit the rest by hand. |
| `components/ui/*.tsx` | Registry components, each with a `.docs.ts` write-up beside it. |
| `lib/planned.ts` | The components the system will have but doesn't yet, following shadcn/ui's set by its names, each with what to use until it exists. |
| `recipes/*.tsx` | Recipes: whole screens built from the components (a settings page, a list with row actions, a form, an app shell), each with a `.recipe.ts` write-up beside it. Checked as product code; their guides are `public/recipes`. |
| `public/r/catalog.json` | Every component, built or planned, as data: other names, jobs, version and changes, what to use instead. Generated by `npm run guides:build`. |
| `app/test/` | Benches for `behaviour:test`: each component in every case its tests need. Not linked from the site. |
| `tests/behaviour/` | The behaviour tests, one file per component, and one for the component page. |
| `lib/cn.ts` | `cn()`: clsx plus tailwind-merge, taught the system's own names (type roles and sizes, radius roles, shadow levels, control heights, layers) so overrides merge correctly |
| `scripts/` | The checks, the token sync, and the builders for the registry, guides, docs data and library |
| `cli/` | `morph-ds`, the system's own install command (its own package) |
| `public/llms.txt` | Machine-readable index for AI coding agents |
| `public/r/` | Built registry output (generated) |

## Install into another project

With the system's own command, `cli/morph-ds.mjs` (the `morph-ds` package, not yet published to npm; from this repository, `npm run morph-ds -- add button --cwd ../my-app`):

```bash
npx morph-ds add button
```

morph-ds carries the registry it was built with, so it needs no address. To install from another (this repository's dev server, say), name it in the project's `components.json`, or pass `--registry`:

```json
"registries": { "@morph-ds": "http://localhost:3000/r/{name}.json" }
```

Each file lands in the project's own folders: the `ui` and `lib` aliases in its `components.json`, found through its tsconfig paths (`@/components/ui` and `@/lib` without one), with the components' imports of each other rewritten to match, and each component's guide beside it. In a monorepo whose `ui` alias points into a workspace package, everything lands in that package. The project needs Tailwind CSS v4 without a class prefix; morph-ds says so plainly when it doesn't.

Then check the project's own code against the system's rules, in their version for product code. It lists each problem with its rule, its fix and the guide section that explains it, and fails when there are any, so it can run before a commit or in CI (`--json` gives the result as data, for tools):

```bash
npx morph-ds check
```

The first time it sets a project up, morph-ds asks whether to add a short note to the project's `AGENTS.md`, the file AI coding tools read when they start, telling them the project uses morph-ds and to read each component's guide before using it. In the agent tests (`npm run evals:agents`) that note took agents from 54 right answers in 60 to 60 in 60, and it held with shadcn's own skill and MCP server installed in the project: no agent with the note used them. `--agents-md` adds it without asking, `--no-agents-md` leaves it out, and later installs keep it up to date without touching the rest of the file. Claude Code reads `AGENTS.md` only when a project has no `CLAUDE.md`, so in a project that has one, morph-ds also adds an `@AGENTS.md` import to it; otherwise Claude Code would never see the note.

AI tools that speak MCP can also reach the system through morph-ds's own server, which only reads: it finds what to use for a job (built, added here, or planned, with what to use until then) and the recipes for whole screens, hands over guides or just the sections asked for, gives the add command, and runs the check. Add it to the project, in Claude Code:

```bash
claude mcp add --scope project morph-ds -- npx morph-ds mcp
```

It reads the project in the folder the tool starts it in; `--cwd <folder>` points it elsewhere. It's a layer over the note, the guides and the check, which work without it.

TypeScript is recommended, since the types catch mistakes, but a JavaScript project works too: with `"tsx": false` in its `components.json`, or a `jsconfig.json` and no `tsconfig.json`, it gets every file as `.jsx` or `.js`, and each guide with JavaScript examples. `npm run registry:build` makes those copies (`scripts/build-javascript.mjs`): the types are cut out where they stand, everything else stays as written, and each copy is checked to be the same program as Babel's own conversion, which shadcn's CLI uses.

Components depend on `@morph-ds/theme` and `@morph-ds/cn`, and those, with `clsx` and `tailwind-merge`, install automatically. `@morph-ds/icon` adds `lucide-react`, animated components add `motion` (the animation runtime), and interactive ones add `@base-ui/react`, each pinned at an exact version. Wrap the app in `<MotionRoot>` once (it is also the stacking context Base UI asks for); the theme sets `body { position: relative }` for overlays on iOS 26 Safari. The theme goes in its own `morph-ds.css`, imported once from the project's stylesheet straight after Tailwind; a project that defines the same token names later in its own CSS overrides the system's. Update `homepage` in `registry.json` and the namespace URL once the registry is hosted somewhere other than localhost.

The registry is in shadcn's format, so shadcn's CLI can install from it too, and `registry:test` proves it does with the pinned version; the docs show only the system's own command.

## Where this comes from

Two NotebookLM reports: a blueprint for the component set and registry, and the Dark UI Elevation System specification. Both were reviewed and corrected before use. What changed, and why:

**From the blueprint**

- **Tailwind v4 is a declared requirement.** The "zero dependencies" claim did not hold, since every component is Tailwind classes. Class merging uses `tailwind-merge`, because plain string concatenation cannot resolve conflicting overrides.
- **Registry via `shadcn build`**, output to `public/r/`. Items reference each other through the `@morph-ds` namespace, not hard-coded URLs.

**From the elevation spec**

> The palette described here has since been replaced (October 2026) by a near-black canvas and a violet accent (Iris), with a violet tint in place of the blue one. The spec's structure still holds: depth from lightness, an even surface ladder, and a switchable shadow channel. The colour notes below are kept as history. Current values are in `docs/how-it-works.md`.

- **The surface hex values are the spec's, and its labels are corrected.** The spec labels the levels +4, +6, +8 and +10 percent lightness. The hexes actually measure +2.7, +5.9, +8.2 and +11.4 points in HSL, with even perceptual steps of about 2.9 OKLab points, so the hexes stay and the labels are fixed.
- **The blue tint is regenerated.** The spec's tinted hexes drift from hue 232 to 213 across the levels, although its algorithm holds hue fixed. The new ones keep hue 230 and saturation 10% at the same perceptual lightness as the neutral levels. 8-bit rounding moves the measured hue by about 4 degrees.
- **The tertiary text color is restricted.** `fg-tertiary` (the spec's muted text) is 4.07:1 on level 4, below AA for body copy. It is used only for placeholders, metadata and large text.
- **Two tiers, after Figma's SDS.** Primitive ramps (`--blue-*`, `--neutral-*`...) feed semantic tokens named role, intent, emphasis (`fg-on-brand-subtle`, `danger-pressed`). Only the semantic tier becomes Tailwind utilities, and none of the names can shadow Tailwind's own palette.
- **Tailwind v4, not v3.** The spec's `tailwind.config.js` is expressed as `@theme` in `globals.css`.
- **Transitions are 150ms**, per the spec, replacing the blueprint's 200ms.
- **Shadows are a channel, not banned.** The spec forbids shadows in dark mode; here they are allowed through `shadow-level-1` to `4` only, transparent until `data-depth="shadow"` switches them on. Rings stay out, because Tailwind draws them with box-shadow.
- **Extensions the spec does not define:** brand, positive, warning and danger fills with hover, pressed and translucent subtle states, each with an "on" text pair, plus lines and the shadow channel. `tokens:check` measures every pair on every surface.
- **The spec is inconsistent about cards.** Section 4.1 puts them at level 1 and section 3.2 at level 2. Cards are level 1 here, with inputs and code blocks at level 2.

## Known limits

- The spec's input boundaries are about 1.1:1 against their container. Here inputs use `line-strong`, at least 3:1, so they are findable by their edge alone.
- The registry theme writes `:root` custom properties and a `[data-theme="violet-tint"]` rule, so it is meant for a project that adopts the dark system outright. It is not a drop-in addition to a light theme.
- `classes:check` needs a production build first, so it is not part of `npm run check`. It covers token classes only; a typo in an ordinary Tailwind utility is still dropped without an error.

## Licence

MIT, see [`LICENSE`](LICENSE).
