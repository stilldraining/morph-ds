# Menu

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

A list of actions or choices that opens from one Button.

Also called: dropdown menu, dropdown, action menu, overflow menu, more menu, kebab menu. Use it to: offer more actions from one button; choose one of several options from a button; hold a row's actions in a list or table.

Version 0.2.0, stamp `7a2d5c92`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- DropdownMenuTrigger wraps one of the system's Buttons, like Tooltip: <DropdownMenuTrigger><Button …/></DropdownMenuTrigger>. There's no asChild, and the trigger isn't a button itself.
- Items run their action through onSelect, not onClick, and the menu closes after. An icon is the icon prop, an element (icon={<Pencil />}), not a child.
- A destructive item is variant="danger", not "destructive". A shortcut is the shortcut prop, keys as for Kbd (shortcut={["mod", "E"]}); there's no DropdownMenuShortcut, and it's only shown: make the keys work yourself.
- There's no inset prop and no DropdownMenuPortal: every label starts at the same edge, and a tick or radio shows at the row's end.
- Ticks and radios are controlled: DropdownMenuCheckboxItem takes checked and onCheckedChange; DropdownMenuRadioGroup takes value and onValueChange, and each DropdownMenuRadioItem a value. They leave the menu open.
- A disabled item says why in its description: <DropdownMenuItem disabled description="Only owners can archive">.
- For going to a page, an item takes href; for a value in a form, a select (planned).

## Rules

- One Button inside DropdownMenuTrigger.
- At least three items; one or two actions are better shown as Buttons.
- Use variant="danger" for destructive items, with a confirmation elsewhere when it can't be undone.
- A shortcut shown in a menu must also work outside it; the menu only shows it.
- className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type. The rule check enforces it (rule 22).

## Use

```tsx
import { Ellipsis } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger>
    <Button variant="ghost" icon={<Ellipsis />} label="Comment actions" />
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem onSelect={reply}>Reply</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## Examples

### A row's actions: icons, a shortcut, a submenu and a danger item

```tsx
"use client";

import { Copy, Ellipsis, FolderInput, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Folder = { id: string; name: string };

export function NoteActions(props: { folders: Folder[]; canDelete: boolean; onRename: () => void; onCopy: () => void; onMove: (folder: string) => void; onDelete: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="sm" icon={<Ellipsis />} label="Note actions" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem icon={<Pencil />} shortcut={["F2"]} onSelect={props.onRename}>
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />} onSelect={props.onCopy}>
          Make a copy
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger icon={<FolderInput />}>Move to</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {props.folders.map((f) => (
              <DropdownMenuItem key={f.id} onSelect={() => props.onMove(f.id)}>
                {f.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" icon={<Trash2 />} disabled={!props.canDelete} description={props.canDelete ? undefined : "Only the note's owner can delete it"} onSelect={props.onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

### Choices kept in state: ticks and one of a few

```tsx
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const densities = { comfortable: "Comfortable", compact: "Compact" } as const;
type Density = keyof typeof densities;

export function ListDisplay() {
  const [density, setDensity] = useState<Density>("comfortable");
  const [previews, setPreviews] = useState(true);
  const [unreadFirst, setUnreadFirst] = useState(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button size="sm" iconEnd={<ChevronDown />}>
          {densities[density]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
          <DropdownMenuLabel>Density</DropdownMenuLabel>
          {(Object.keys(densities) as Density[]).map((d) => (
            <DropdownMenuRadioItem key={d} value={d}>
              {densities[d]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Show</DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={previews} onCheckedChange={setPreviews}>
            Message previews
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={unreadFirst} onCheckedChange={setUnreadFirst}>
            Unread first
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

## Props

### Menu

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Controlled open state. Leave out to let the menu manage itself. |
| `defaultOpen` | `boolean` | `false` | Open when it first appears, while the menu manages itself. |
| `onOpenChange` | `(open: boolean) => void` |  | Called with the new state when the menu opens or closes. |

### DropdownMenuContent

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom"` | `"bottom"` | The side it opens on; it flips when there's no room. |
| `align` | `"start" \| "end"` | `"start"` | Which edge of the trigger it lines up with. |

### DropdownMenuItem

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `icon` | `IconElement` |  | A Lucide icon before the label. Example: `<Download />`. |
| `shortcut` | `Keys` |  | The same action's keyboard shortcut, as for Kbd: ["mod", "E"]. It's shown; binding the keys is up to you. |
| `variant` | `"default" \| "danger"` | `"default"` | "danger" for actions that destroy something. |
| `disabled` | `boolean` | `false` | Shown and reachable, but can't be chosen. |
| `description` | `React.ReactNode` |  | A line in secondary text under the label: what it does, or why it's disabled. |
| `onSelect` | `() => void` |  | Runs when it's chosen; the menu then closes. |
| `href` | `string` |  | Makes it a link to this address, for an item that goes somewhere rather than does something. |
| `target` | `React.HTMLAttributeAnchorTarget` |  | Where a link opens: "_blank" for a new tab. |

### DropdownMenuCheckboxItem

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `checked` | `boolean` | required | Whether it's ticked: the menu shows your state; it doesn't keep its own. |
| `onCheckedChange` | `(checked: boolean) => void` | required | Runs with the new state when it's chosen. |
| `disabled` | `boolean` | `false` | Shown and reachable, but can't be changed. |
| `description` | `React.ReactNode` |  | A line in secondary text under the label: what it does, or why it's disabled. |

### DropdownMenuRadioGroup

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `V` | required | The chosen option's value: the menu shows your state; it doesn't keep its own. |
| `onValueChange` | `(value: V) => void` | required | Runs with an option's value when it's chosen. |

### DropdownMenuRadioItem

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | required | What onValueChange gets when this option is chosen. |
| `disabled` | `boolean` | `false` | Shown and reachable, but can't be chosen. |
| `description` | `React.ReactNode` |  | A line in secondary text under the label: what it does, or why it's disabled. |

### DropdownMenuSubTrigger

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `icon` | `IconElement` |  | A Lucide icon before the label. Example: `<Download />`. |
| `disabled` | `boolean` | `false` | Shown and reachable, but the submenu can't be opened. |

## Built in; don't rebuild

- The WAI-ARIA menu button pattern: the trigger says it opens a menu and whether it's open; items are menuitem, menuitemcheckbox or menuitemradio with aria-checked.
- A label inside a group names it for screen readers.
- Labels are secondary text: tertiary falls below 4.5:1 on surface 4.
- Items are 32px on every screen, the whole row tappable; a tap opens a submenu.
- Keys: Enter: on the trigger, opens the menu on its first item (Space and ↓ too; ↑ opens on the last one that can be chosen). On an item, chooses it; ↑ + ↓: move between items, wrapping round. Disabled items can be reached, not chosen; Home: the first item; End, the last. A letter jumps to the next item starting with it; →: opens a submenu on its first item; ← closes it and returns to its item; Space: changes a tick or radio and leaves the menu open, so several can be set; Esc: closes this level and returns focus to what opened it. Tab closes every level and moves on.
- Motion: grows out of its trigger: fades in from 96% and 4px toward the trigger, from the side it lands on (opening); the same, from the side it opens on (100ms of pointing, a click, or →); on at once, with no fade, so it keeps up with a fast hand (pointer or arrow keys); takes the pressed colour at once while held; on release the menu closes at once (pressing it); fades out; an open submenu goes with it (choosing, Esc, Tab or a click outside). With reduced motion: menus fade in and out where they rest; nothing grows or moves. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Button (`@/components/ui/button`, guide `button.md`): the trigger, and actions that don't need a menu.
- Kbd (`@/components/ui/kbd`, guide `kbd.md`): the shortcuts beside items.
- Breadcrumb (`@/components/ui/breadcrumb`, guide `breadcrumb.md`): will fold long trails into a Menu.

Use something else:

- Navigation the page shows all the time: links.
- Choosing a value in a form: Select, which is planned; until then, a Menu of radio items whose trigger shows the current choice.
- One or two actions: Buttons, shown directly.
- Two to five view options seen at once: Segmented control.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add dropdown-menu
```

It brings the theme and `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `lib/anchor.ts`, `lib/overlays.ts`, `components/ui/icon.tsx`, `components/ui/kbd.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `@base-ui/react@1.9.0`, `lucide-react@1.50.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/dropdown-menu.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.2.0 (2026-12-05): Moves on the reveal role in CSS, which Base UI's own marks switch, instead of code of its own. It fades out whatever closes it, Esc and a click outside included.
- 0.1.1 (2026-12-04): Items stay 32px on touch screens instead of growing to 44px, as shadcn's do; the whole row is the tap area.
- 0.1.0 (2026-11-06): First version, before the first release.
