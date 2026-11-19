# Card

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

A container that groups one thing: a related item, a setting, a summary. Give it an href and the whole card is a link.

Also called: tile, panel, box, container. Use it to: group one item's details; show a summary or a setting; make a whole tile a link.

Version 0.1.0, stamp `b2600c05`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- Three parts only: Card, CardTitle and CardDescription. There's no CardHeader, CardContent, CardFooter or CardAction: put content and buttons straight inside Card, grouping them with flex and a gap role (gap-related, gap-group) on a div.
- CardTitle is a div unless you give it as="h2" to "h6": pick the level that fits the page's outline.
- Its fill is the see-through bg-lift, so it's one step lighter on any surface. Don't give it bg-card, bg-surface-*, a border colour or a shadow of your own; className is for layout (gap, width, placement).
- href makes the whole card one link. A link card holds no buttons or other links (rule 18); a card with actions is a plain Card with Buttons inside.
- Padding and corners come with it (p-4, rounded-card). Don't override them per card.

## Rules

- A link card holds no other links or buttons. The rule check enforces it (rule 18).
- className is for placement only (margin, width, and flex or grid placement); never its fill, edge, corners or padding: the see-through fill works on every surface. The rule check enforces it (rule 22).
- Descriptions use secondary text or brighter.

## Use

```tsx
import { Card, CardDescription, CardTitle } from "@/components/ui/card"

<Card>
  <CardTitle as="h3">Storage</CardTitle>
  <CardDescription>18 GB of 50 GB used.</CardDescription>
</Card>
```

## Examples

### A setting's card, with its action at the end

```tsx
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export function TwoStepCard({ on, onSetUp }: { on: boolean; onSetUp: () => void }) {
  return (
    <Card className="flex-row items-center justify-between gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h3">Two-step sign-in</CardTitle>
        <CardDescription>{on ? "On: a code from your phone is asked for at sign-in." : "Off: anyone with your password can sign in."}</CardDescription>
      </div>
      {!on && <Button onClick={onSetUp}>Set up</Button>}
    </Card>
  );
}
```

### A grid of link cards

```tsx
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const guides = [
  { href: "/learn/routing", title: "Routing", line: "Pages, layouts and links." },
  { href: "/learn/data", title: "Fetching data", line: "On the server, cached." },
  { href: "/learn/forms", title: "Forms", line: "Actions, checks and errors." },
];

export function GuideCards() {
  return (
    <div className="@container">
      <div className="grid gap-group @md:grid-cols-3">
        {guides.map((g) => (
          <Card key={g.href} href={g.href}>
            <CardTitle as="h3">{g.title}</CardTitle>
            <CardDescription>{g.line}</CardDescription>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

## Props

### Card

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `href` | `string` |  | Makes the whole card one link. Put no other links or buttons inside it: one link can't contain another (rule 18). A card with actions is a plain card. |

### CardTitle

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `as` | `"h2" \| "h3" \| "h4" \| "h5" \| "h6" \| "div"` |  | The heading level that fits the page's outline. A plain div by default. |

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
- Choosing one option out of several: Choice card, which is planned; until then, a SegmentedControl for two to five short options, or a Menu of radio items for more.
- A card with buttons or links of its own: a plain Card, not a link card.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add card
```

It brings the theme and `lib/cn.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/card.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-06): First version, before the first release.
