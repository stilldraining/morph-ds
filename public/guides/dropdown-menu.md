# Menu

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

A list of actions or choices that opens from one Button.

## Rules

- One Button inside DropdownMenuTrigger.
- At least three items; one or two actions are better shown as Buttons.
- Use variant="danger" for destructive items, with a confirmation elsewhere when it can't be undone.
- A shortcut shown in a menu must also work outside it; the menu only shows it.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Controlled open state. Leave out to let the menu manage itself. |
| `defaultOpen` | `boolean` | `false` | Open when it first appears, while the menu manages itself. |
| `onOpenChange` | `(open: boolean) => void` |  | Called with the new state when the menu opens or closes. |

## Built in; don't rebuild

- The WAI-ARIA menu button pattern: the trigger says it opens a menu and whether it's open; items are menuitem, menuitemcheckbox or menuitemradio with aria-checked.
- A label inside a group names it for screen readers.
- Labels are secondary text: tertiary falls below 4.5:1 on surface 4.
- Items are 32px with a mouse and grow to 44px on touch screens; a tap opens a submenu.
- Keys: Enter: on the trigger, opens the menu on its first item (Space and ↓ too; ↑ opens on the last one that can be chosen). On an item, chooses it; ↑ + ↓: move between items, wrapping round. Disabled items can be reached, not chosen; Home: the first item; End, the last. A letter jumps to the next item starting with it; →: opens a submenu on its first item; ← closes it and returns to its item; Space: changes a tick or radio and leaves the menu open, so several can be set; Esc: closes this level and returns focus to what opened it. Tab closes every level and moves on.
- Motion: grows out of its trigger: fades in from 96% and 4px toward the trigger, from the side it lands on (opening); the same, from the side it opens on (100ms of pointing, a click, or →); on at once, with no fade, so it keeps up with a fast hand (pointer or arrow keys); takes the pressed colour while held; on release the menu closes at once (pressing it); fades out; an open submenu goes with it (choosing, Esc, Tab or a click outside). With reduced motion: menus fade in and out where they rest; nothing grows or moves. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Button (`@/components/ui/button`, guide `button.md`): the trigger, and actions that don't need a menu.
- Kbd (`@/components/ui/kbd`, guide `kbd.md`): the shortcuts beside items.
- Breadcrumb (`@/components/ui/breadcrumb`, guide `breadcrumb.md`): will fold long trails into a Menu.

Use something else:

- Navigation the page shows all the time: links.
- Choosing a value in a form: a select (planned).
- One or two actions: Buttons, shown directly.
- Two to five view options seen at once: Segmented control.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

The full reference for the system is its llms.txt.

## Install

```bash
npx morph-ds add dropdown-menu
```

It brings the theme and `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `lib/anchor.ts`, `lib/overlays.ts`, `components/ui/icon.tsx`, `components/ui/kbd.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `@base-ui/react@1.9.0`, `lucide-react@1.50.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/dropdown-menu.tsx` and those files, and the theme's tokens into `app/globals.css`.
