# Tooltip

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

A short label for a control, shown on hover or keyboard focus: what it does, and its shortcut.

Also called: hint, hover text, title text, info tip. Use it to: name an icon-only button; show a control's shortcut.

Version 0.2.0, stamp `2dda0162`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- One component that wraps its trigger, with the text in content: <Tooltip content="…"><Button …/></Tooltip>. There's no TooltipProvider, TooltipTrigger, TooltipContent or asChild; <MotionRoot> in the root layout already groups every tooltip.
- A shortcut is the shortcut prop, keys as for Kbd (shortcut={["mod", "B"]}): it draws a small Kbd. Don't put a Kbd in content.
- The trigger is one element that takes focus, usually a Button. An icon-only Button keeps its own label; the tooltip doesn't replace it.
- content is a few words of plain text. Nothing clickable inside, no arrow, no delayDuration: it shows after 400ms and never on touch, so it can't be the only place something is said.
- side is "top" (default), "right", "bottom" or "left"; align is "start", "center" or "end". It flips by itself when there's no room.

## Rules

- Text only: nothing clickable inside, and never anything people need on touch.
- One trigger that takes focus. A disabled control can't show one.
- A few words: it wraps at 240px, and a second line is the limit.
- className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type. The rule check enforces it (rule 22).

## Use

```tsx
import { Pin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip } from "@/components/ui/tooltip"

<Tooltip content="Pin to top">
  <Button variant="ghost" icon={<Pin />} label="Pin to top" />
</Tooltip>
```

## Examples

### A toolbar of icon-only buttons, each with its name and shortcut

```tsx
"use client";

import { Redo2, Undo2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function HistoryButtons({ canUndo, canRedo, onUndo, onRedo }: { canUndo: boolean; canRedo: boolean; onUndo: () => void; onRedo: () => void }) {
  return (
    <div className="flex gap-1">
      <Tooltip content="Undo" shortcut={["mod", "Z"]}>
        <Button variant="ghost" size="sm" icon={<Undo2 />} label="Undo" disabled={!canUndo} onClick={onUndo} />
      </Tooltip>
      <Tooltip content="Redo" shortcut={["mod", "shift", "Z"]}>
        <Button variant="ghost" size="sm" icon={<Redo2 />} label="Redo" disabled={!canRedo} onClick={onRedo} />
      </Tooltip>
    </div>
  );
}
```

### Adding to what's on screen: the full date behind a short one

```tsx
import { Tooltip } from "@/components/ui/tooltip";

export function Posted({ at }: { at: Date }) {
  const full = at.toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short" });
  const short = at.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return (
    <Tooltip content={full} side="bottom" align="start">
      <time dateTime={at.toISOString()} tabIndex={0} className="rounded-inline text-body-sm text-fg-tertiary focus-ring">
        {short}
      </time>
    </Tooltip>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `content` | `string` | required | A few words of plain text: what the control does, or its full name. |
| `shortcut` | `(KeyName \| (string & {}))[]` |  | A keyboard shortcut for the same action, shown after the text: ["mod", "C"]. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | The side it opens on; it flips to the opposite side when there is no room. |
| `align` | `"center" \| "start" \| "end"` | `"center"` | Above or below, which end it lines up with: centred (default), or along the trigger's start or end edge, for a wide trigger whose text starts at its edge. |
| `disabled` | `boolean` | `false` | Never shows, while the trigger's own label is in view (a sidebar item outside the rail). Kept mounted, so the trigger isn't rebuilt when it turns on. |

## Built in; don't rebuild

- The trigger is described by it (aria-describedby), unless it only repeats the trigger's label, which would be read twice.
- It meets WCAG 1.4.13: Esc dismisses it, the pointer can move onto it, and it stays while hovered or focused.
- Default text on surface 4: 13.0:1 or more.
- It shows on keyboard focus only, not on a click, so pressing a button never leaves a label hanging.
- Keys: Tab: focusing the trigger shows it after the wait; Esc: closes it without moving focus. It stays closed until focus or the pointer leaves.
- Motion: fades in, growing from 96% and 4px toward its trigger (after the hover or focus wait); fades out (hover or focus ends); shows at once, with no entrance (moving to another trigger soon after one closes). With reduced motion: it fades in where it rests; nothing grows or moves. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Kbd (`@/components/ui/kbd`, guide `kbd.md`): the shortcut inside it.
- Button (`@/components/ui/button`, guide `button.md`): the usual trigger, often icon-only.
- Menu (`@/components/ui/dropdown-menu`, guide `dropdown-menu.md`): a list of actions from one control.

Use something else:

- Links, buttons or anything to click: Popover, which is planned; until then, a Menu for actions, or the text on the page.
- Something people must read to finish a task: text on the page.
- Feedback after an action: Toast.
- Explaining why a control is disabled: text beside it: a disabled control can't be focused.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add tooltip
```

It brings the theme and `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `lib/anchor.ts`, `components/ui/kbd.tsx`, `lib/overlays.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `@base-ui/react@1.9.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/tooltip.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.2.0 (2026-12-05): Moves on the reveal role in CSS, which Base UI's own marks switch (shadcn's Base UI way), instead of code of its own: the same entrance, exit and hand-over between neighbours.
- 0.1.0 (2026-11-06): First version, before the first release.
