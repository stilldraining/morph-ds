# AI-Native Design System

Agent UI components for React 19 + TypeScript + Tailwind CSS v4, distributed as a [shadcn registry](https://ui.shadcn.com/docs/registry). Each component is a single `.tsx` file that consumers own after install.

## Develop

```bash
npm run dev             # showcase at http://localhost:3000
npm run registry:build  # check token sync, then build public/r/*.json
npm run typecheck
npm run lint
```

## Layout

| Path | What it is |
| --- | --- |
| `registry.json` | Source of truth for registry items (theme, `cn`, components) |
| `app/globals.css` | Same tokens as the `theme` item, for the showcase; `scripts/check-theme-sync.mjs` fails the build if they drift |
| `components/ui/*.tsx` | Registry components |
| `lib/cn.ts` | `cn()` — clsx + tailwind-merge, aware of the `text-h1`…`text-caption` utilities |
| `components/demo/` | Showcase-only code (not published) |
| `public/llms.txt` | Machine-readable index for AI coding agents |
| `public/r/` | Built registry output (generated) |

## Install into another project

Add the namespace to that project's `components.json`:

```json
"registries": { "@ai-native": "http://localhost:3000/r/{name}.json" }
```

Then:

```bash
npx shadcn@latest add @ai-native/cited-answer
```

Dependencies (`@ai-native/theme`, `@ai-native/cn`, `@ai-native/inline-citation`, `clsx`, `tailwind-merge`) are installed automatically. Update the `homepage` in `registry.json` and the namespace URL once the registry is hosted somewhere other than localhost.

## Differences from the original blueprint

- **Tailwind v4 is a declared requirement.** The blueprint's "zero dependencies" claim didn't hold, since its components were all Tailwind classes. Class merging uses `tailwind-merge`, because plain string concatenation can't resolve conflicting overrides.
- **Honest palette.** The blue ramp is custom (close to Tailwind `sky`), not Material. Semantic tokens, including new success/warning/danger/info colors, replace hardcoded `red-600`/`green-100` classes. Every text/background pair meets WCAG AA.
- **Accessibility gaps closed.** The fixes cover real buttons instead of clickable divs, `aria-controls` and live regions, labeled progress bars, non-color diff markers, and citation popovers that close on Escape and return focus.
- **Spec'd behavior implemented.** Nested reasoning steps, the context breakdown and the split diff view now work, and `[n]` markers render as inline citations.
- **Registry via `shadcn build`.** It replaces the hand-written build script and outputs to `public/r/`, where Next serves it. Items reference each other through the `@ai-native` namespace rather than hard-coded URLs.
- **Decision Inbox uses checkboxes, not a listbox.** Each row needs its own Review button, and `role="option"` children can't contain interactive controls. Native checkboxes also behave the same in every screen reader.
