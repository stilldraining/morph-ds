# Card

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

A container that groups one thing: a related item, a setting, a summary. Give it an href and the whole card is a link.

## Rules

- A link card holds no other links or buttons. The rule check enforces it (rule 18).
- Don't restyle its fill: it's see-through so it works on every surface.
- Descriptions use secondary text or brighter.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `href` | `string` |  | Makes the whole card one link. Put no other links or buttons inside it: one link can't contain another (rule 18). A card with actions is a plain card. |

## Built in; don't rebuild

- A link card is one link, named by its CardTitle.
- Secondary text on the fill measures at least 5.0:1 in every state, on every surface.
- Set CardTitle's as to the heading level that fits the page's outline.
- Keys: Tab: moves to a link card and shows the focus ring; Enter: follows a link card.
- Motion: lift to lift-hover (hover (link card)); to lift-pressed (press (link card)). With reduced motion: the same: only colour changes, so nothing is removed. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Button (`@/components/ui/button`, guide `button.md`): an action, rather than a place to go.
- Table (`@/components/ui/table`, guide `table.md`): many rows of the same thing.

Use something else:

- Laying out a page's large regions: the panel role (rounded-panel).
- Many rows of the same thing: a table or a list.
- Choosing one option out of several: a choice card (planned).
- A card with buttons or links of its own: a plain Card, not a link card.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

The full reference for the system is its llms.txt.

## Install

```bash
npx morph-ds add card
```

It brings the theme and `lib/cn.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/card.tsx` and those files, and the theme's tokens into `app/globals.css`.
