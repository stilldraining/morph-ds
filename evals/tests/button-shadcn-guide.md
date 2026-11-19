You are working in a product's codebase: a TypeScript app built with React 19, Next.js 16 and Tailwind CSS v4. It uses a design system whose components are installed in `components/ui`; its reference for AI tools is at the end of this message.

## Task

Build `ShareBar`, the sharing actions above a shared document.

- An outline "Copy link" button with the Link icon on its left, calling `onCopy`.
- An icon button (the Share2 icon) for more share options, calling `onMore`.
- A destructive "Revoke access" button calling `onRevoke`. The page asks for confirmation itself, so call it directly.

Export it as `export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void })`.

## How to answer

Write the complete file `components/share-bar.tsx`. Reply with that file in one ```tsx code block. Don't ask questions: where something is unclear, decide, and say what you decided in a one-line comment in the code. Use only what the app already has: react, next, lucide-react, motion, and the design system (`@/components/ui/...`, with `cn` from `@/lib/cn`).

## The design system's reference for AI tools

# Button

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

Starts an action. Secondary by default; one primary per view.

Also called: CTA, icon button, toggle, toggle button, submit button, link button, action. Use it to: start an action; submit a form; confirm or cancel; ask before deleting something, in place; turn a setting on or off as a toggle; go to a page from something that looks like a button.

Version 0.1.0, stamp `a5b9afac`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- Variants are primary, secondary (the default), ghost and danger. There's no default, outline, destructive or link variant.
- Sizes are xs, sm, md (the default) and lg. There's no icon size: an icon-only button is icon plus label.
- Icons are props that take elements: icon={<Download />} before the label, iconEnd={<ArrowRight />} after it. Not icons as children, not icon={Download}, not leftIcon or startIcon. To keep icons in a list, type them as IconElement from @/components/ui/icon.
- There's no asChild. To navigate, give it href and it renders a real link.
- type defaults to "button", so it never submits a form by accident. A form's submit button takes type="submit".
- Busy is loading, not isLoading. It draws its own spinner, keeps its width and ignores clicks.
- pressed (a toggle) works on secondary and ghost only, and label is for icon-only buttons; anything else is a type error. A button with text is named by its text.
- A menu's button with something switched on in its menu takes selected, not pressed and not a className tint: it isn't a toggle itself. Secondary and ghost only.
- A button whose label changes keeps one width with reserve (the other labels), not min-w-* or a fixed width: <Button reserve={["Follow", "Following"]}>{following ? "Following" : "Follow"}</Button>.
- It animates itself. Don't wrap it in motion or add animation classes of your own.

## Rules

- One primary button per view: a split button joined in a Button group counts once, and never one on every row of a list. The rule check enforces it (rule 23).
- className is for placement only (margin, and flex or grid placement such as ml-auto); never colour, size, width, padding, corners or type. Choose a variant and size; fullWidth fills a container, reserve keeps the widest label's width. The rule check enforces it (rule 22).
- Use href for navigation, never onClick with a router push. Menu items and cards take href too. The rule check enforces it (rule 24).
- Hand icons over as elements, icon={<Download />}, never as bare icons. The rule check enforces it (rule 10).
- Something that destroys asks first, in place: the button gives way to the question, with Keep and a danger button that commits.

## Use

```tsx
import { Button } from "@/components/ui/button"

<Button>Download</Button>
```

## Examples

### A form that saves: submit, busy while it works, and ready again if it fails

```tsx
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export function ProfileForm({ onSave, onCancel }: { onSave: (data: FormData) => Promise<void>; onCancel: () => void }) {
  const [saving, setSaving] = useState(false);
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setSaving(true);
        try {
          await onSave(new FormData(event.currentTarget));
        } finally {
          setSaving(false);
        }
      }}
      className="flex flex-col gap-group"
    >
      {/* …the fields… */}
      <div className="flex justify-end gap-related">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={saving}>
          Save profile
        </Button>
      </div>
    </form>
  );
}
```

### Navigation that looks like a button, and a disabled one with its reason beside it

```tsx
import { ArrowRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ProjectsHeader({ canCreate }: { canCreate: boolean }) {
  return (
    <div className="flex items-center gap-related">
      <Button href="/projects/new" variant="primary" icon={<Plus />} disabled={!canCreate}>
        New project
      </Button>
      {!canCreate && <p className="text-body-sm text-fg-secondary">Your plan allows no more projects.</p>}
      <Button href="/projects/archive" variant="ghost" iconEnd={<ArrowRight />} directional className="ml-auto">
        Archive
      </Button>
    </div>
  );
}
```

### Icon-only toggles in a toolbar, each named and with a tooltip

```tsx
"use client";

import { Bold, Italic } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function TextStyle() {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  return (
    // A labelled group: role="toolbar" would promise arrow-key focus, which this row doesn't have.
    <div role="group" aria-label="Text style" className="flex gap-related">
      {/* "mod" shows as ⌘ on a Mac and Ctrl elsewhere. */}
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="xs" icon={<Bold />} label="Bold" pressed={bold} onPressedChange={setBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="xs" icon={<Italic />} label="Italic" pressed={italic} onPressedChange={setItalic} />
      </Tooltip>
    </div>
  );
}
```

### Something that destroys asks first, in place

```tsx
"use client";

import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function DeleteProject({ onDelete }: { onDelete: () => void }) {
  const [asking, setAsking] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  // Focus follows the swap: to Keep when the question appears, back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  if (!asking) {
    return (
      <Button ref={start} variant="ghost" icon={<Trash2 />} onClick={() => setAsking(true)}>
        Delete project
      </Button>
    );
  }
  return (
    <div role="group" aria-label="Delete project" className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Delete this project for good?</p>
      <Button ref={keep} variant="ghost" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. */}
      <Button variant="danger" onClick={onDelete}>
        Delete
      </Button>
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger"` | `"secondary"` | How loud it is: secondary (the default) for most actions, primary for the one main action, ghost for quiet ones, danger for what destroys. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | The control height: xs 28 for toolbars, sm 32, md 40, lg 48. |
| `icon` | `IconElement` |  | An icon before the label: what the action is. Example: `<Download />`. |
| `iconEnd` | `IconElement` |  | An icon after the label: where it goes. Example: `<ArrowRight />`. |
| `directional` | `boolean` | `false` | Flip the icons in right-to-left languages, for arrows and chevrons. |
| `loading` | `boolean` | `false` | Busy: keeps its width, shows a spinner, ignores clicks. |
| `fullWidth` | `boolean` | `false` | Fill the width of the container, for stacked actions on small screens. |
| `reserve` | `string[]` |  | The other labels it can show. It keeps the width of the widest, so nothing beside it moves when its label changes. Example: `["Follow", "Following"]`. |
| `pressed` | `boolean` |  | Makes it a toggle (secondary and ghost only). On, it takes the brand tint. |
| `onPressedChange` | `(pressed: boolean) => void` |  | Called with the new value when a toggle is pressed. |
| `selected` | `boolean` |  | A menu's button with something switched on in its menu (a filter, a setting) takes the toggle's on look. Secondary and ghost only. |
| `label` | `string` |  | The name read out, for an icon-only button. Required when there's no text. |
| `href` | `string` |  | Renders a link that looks like a button, so navigation stays a real link. |
| `disabled` | `boolean` | `false` | Can't be used: no hover, press or motion. Wins over every other state. |

Anything not listed passes to the <button>, or to the <a> when there's an href.

## Built in; don't rebuild

- Read as its label and role: "Download, button"; as a toggle, pressed or not.
- An icon-only button needs label and a Tooltip naming it; without label the code won't compile.
- Its tap area is at least 44px on touch screens, without changing how it looks.
- While loading it stays reachable but does nothing, so focus never jumps. Disabled, a button or a link leaves the tab order, so say nearby why it's disabled.
- Keys: Enter: presses it, or switches a toggle on or off; Space: the same as Enter, on a button; a link (href) takes Enter only; Tab: reaches it and shows the focus ring.
- Motion: shrinks to 97% and springs back on release (pressing); the label gives way to the spinner, and back (loading begins and ends); the fill and text change colour (hover, press and toggling); turns until the wait is over (while loading). With reduced motion: no shrink on press; colour changes and the spinner's fade stay. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.
- Contrast meets WCAG 2.2 AA in every state, on every surface, in both of the system's (dark) themes; the closest is primary label at 5.05:1 against 4.5:1. Don't change its colours.

## Related

- Tooltip (`@/components/ui/tooltip`, guide `tooltip.md`): naming an icon-only button and its shortcut.
- Menu (`@/components/ui/dropdown-menu`, guide `dropdown-menu.md`): a button that opens a list of actions.
- Button group (`@/components/ui/button-group`, guide `button-group.md`): buttons joined into one control, such as a split button.
- Segmented control (`@/components/ui/segmented-control`, guide `segmented-control.md`): one choice from a few.
- Kbd (`@/components/ui/kbd`, guide `kbd.md`): a key people press, shown inside a button.

Use something else:

- Going somewhere from inside a sentence: a plain link (next/link), not a Button.
- A setting that's on or off: Switch, which is planned; until then, a ghost toggle Button named for the setting.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add button
```

It brings the theme and `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `components/ui/icon.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `lucide-react@1.50.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/button.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-06): First version, before the first release.
