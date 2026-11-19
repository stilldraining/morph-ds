# Button group

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

Buttons that belong together, joined into one control: a split button, or a few related actions.

Also called: split button, action group, button bar, toolbar. Use it to: join a main action to a menu of related ones; keep a few related actions together.

Version 0.1.0, stamp `a6f886bd`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- label is required: it names the group for screen readers (role="group"). Each icon-only Button inside still has its own label.
- Its children are the system's Buttons, all the same variant and size: secondary, primary or danger. Not ghost: a ghost button has no edge to join, so put ghost buttons side by side in a flex row with gap-related instead.
- The joins, inner corners and focus ring come with it. Don't remove its corners or edges, pull its parts together with negative margins, or add a ButtonGroupSeparator; there's no ButtonGroupText and no orientation.
- A split button is a Button and a DropdownMenu whose trigger is an icon-only Button with ChevronDown, side by side in one ButtonGroup.
- For choosing one option of a few, use a SegmentedControl, not a group of toggle Buttons.

## Rules

- Give it a label.
- Every part one variant and one size; no ghost groups.
- className is for placement only (margin, and flex or grid placement); its parts' look comes from their variant and size. The rule check enforces it (rule 22).

## Use

```tsx
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

<ButtonGroup label="Message">
  <Button size="sm">Archive</Button>
  <Button size="sm">Snooze</Button>
  <Button size="sm">Report</Button>
</ButtonGroup>
```

## Examples

### A split button: the main action, and a menu of the others

```tsx
"use client";

import { ChevronDown, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function PublishButton({ onPublish, onSchedule, onDraft }: { onPublish: () => void; onSchedule: () => void; onDraft: () => void }) {
  return (
    <ButtonGroup label="Publish">
      <Button variant="primary" icon={<Send />} onClick={onPublish}>
        Publish now
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="primary" icon={<ChevronDown />} label="More ways to publish" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={onSchedule}>Schedule for later</DropdownMenuItem>
          <DropdownMenuItem onSelect={onDraft}>Keep as a draft</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
```

### Paging: icon-only buttons, each with its own label

```tsx
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export function Pager({ page, pages, onPage }: { page: number; pages: number; onPage: (page: number) => void }) {
  return (
    <ButtonGroup label="Pages">
      <Button size="sm" icon={<ChevronLeft />} directional label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} />
      <Button size="sm" icon={<ChevronRight />} directional label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)} />
    </ButtonGroup>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | required | Names the group for screen readers: "Copy for an AI". |

## Built in; don't rebuild

- A group with a name (label), so a screen reader announces what the buttons belong to.
- Each icon-only part has its own label, as any icon button.
- A focused part draws its ring above its neighbours, so it is never cut off.
- A disabled part keeps the group's fill and edge, so the group stays one shape; only its label dims, at 3:1 or more.
- Keys: Tab: moves from part to part, as separate buttons.
- Motion: its own fill, on the state role; no shrink, so a join never opens (hover and press). With reduced motion: nothing moves; colours still change. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.
- Contrast meets WCAG 2.2 AA in every state, on every surface, in both of the system's (dark) themes; the closest is disabled part's label, secondary at 3.02:1 against 3:1. Don't change its colours.

## Related

- Button (`@/components/ui/button`, guide `button.md`): each part.
- Menu (`@/components/ui/dropdown-menu`, guide `dropdown-menu.md`): the arrow of a split button opens one.
- Segmented control (`@/components/ui/segmented-control`, guide `segmented-control.md`): choosing one of a few options.

Use something else:

- Choosing one option of a few: a Segmented control.
- Quiet actions with no edge: ghost buttons side by side.
- Many actions: a Menu.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add button-group
```

It brings the theme and `lib/cn.ts`, `components/ui/button.tsx`, `lib/motion.ts`, `lib/motion-tokens.ts`, `components/ui/icon.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `clsx@2.1.1`, `tailwind-merge@3.7.0`, `lucide-react@1.50.0`, `motion@14.0.0`, then copy `components/ui/button-group.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-06): First version, before the first release.
