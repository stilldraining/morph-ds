# AI-Native Design System

Agent UI components for React 19, TypeScript and Tailwind CSS v4, distributed as a [shadcn registry](https://ui.shadcn.com/docs/registry). Each component is one `.tsx` file that consumers own after install.

**Status:** the foundations are complete. They cover color and depth (primitives, semantic tokens and a switchable shadow channel), type, spacing, radius, layering, motion and icons, plus the `cn` helper, the registry theme and the checks that enforce them. The component set is being rebuilt from scratch on top of them; the earlier set is in git history at `b5face9`. Nothing is hosted or published.

The system is dark only. Depth comes from surface lightness first: the closer a surface is to you, the lighter it is. A shadow channel, tuned for dark, can be switched on with `data-depth="shadow"`. The token reference, the component list and the rules for AI coding agents live in [`public/llms.txt`](public/llms.txt), which is also served at `/llms.txt`.

## Develop

```bash
npm run dev             # showcase at http://localhost:3000
npm run check           # typecheck, lint, rules:check and tokens:check
npm run registry:build  # regenerate the theme item, then build public/r/*.json
npx next build          # production build of the showcase
```

| Script | What it does |
| --- | --- |
| `tokens:sync` | Regenerates the `theme` item in `registry.json` from `app/globals.css`. `registry:build` runs it for you. |
| `tokens:check` | Fails if `registry.json` is stale, if any color pair misses its WCAG threshold on the neutral or the violet-tinted surfaces, or if a type size is off the 4px grid or a type role points at a token that does not exist. |
| `rules:check` | Fails on pure black, shadows outside the depth channel, rings, raw or arbitrary colors, color tokens used with the wrong kind of utility, `dark:` variants, clickable `<div>`s, disallowed imports (including `framer-motion`, and `motion/react` outside a `"use client"` file), off-grid spacing, size-named radius, z-index numbers, icons not rendered through `<Icon>`, and type outside the rules (components use roles only; nobody uses Tailwind's sizes or arbitrary values). |
| `classes:check` | After `npx next build`, fails if a token class used in source is missing from the built CSS, or looks like a misspelled token name. Tailwind otherwise drops unknown classes without an error. |
| `typecheck` | Runs `next typegen` first, so it works on a fresh clone. |

## Layout

| Path | What it is |
| --- | --- |
| `app/globals.css` | The tokens: color primitives and semantic colors, the shadow channel, type primitives and roles, spacing, radius, layers and transitions. The one place to edit them. |
| `registry.json` | Registry items. The `theme` item is generated from `globals.css`; edit the rest by hand. |
| `components/ui/*.tsx` | Registry components. Only the `icon` primitive so far. |
| `lib/cn.ts` | `cn()`: clsx plus tailwind-merge, taught the system's own names (type roles and sizes, radius roles, shadow levels, control heights, layers) so overrides merge correctly |
| `scripts/` | Token sync, contrast check and rules check |
| `public/llms.txt` | Machine-readable index for AI coding agents |
| `public/r/` | Built registry output (generated) |

## Install into another project

Add the namespace to that project's `components.json`:

```json
"registries": { "@ai-native": "http://localhost:3000/r/{name}.json" }
```

Then:

```bash
npx shadcn@latest add @ai-native/theme
```

Components will depend on `@ai-native/theme` and `@ai-native/cn`, and those, with `clsx` and `tailwind-merge`, install automatically. `@ai-native/icon` adds `lucide-react`, and animated components add `motion` (the animation runtime), each pinned at an exact version. The theme writes its tokens into your `globals.css`, including `--background`; if your project defines that itself, make sure no later rule overrides it. Update `homepage` in `registry.json` and the namespace URL once the registry is hosted somewhere other than localhost.

## Where this comes from

Two NotebookLM reports: a blueprint for the component set and registry, and the Dark UI Elevation System specification. Both were reviewed and corrected before use. What changed, and why:

**From the blueprint**

- **Tailwind v4 is a declared requirement.** The "zero dependencies" claim did not hold, since every component is Tailwind classes. Class merging uses `tailwind-merge`, because plain string concatenation cannot resolve conflicting overrides.
- **Registry via `shadcn build`**, output to `public/r/`. Items reference each other through the `@ai-native` namespace, not hard-coded URLs.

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
