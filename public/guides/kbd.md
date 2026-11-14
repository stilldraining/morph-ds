# Kbd

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

A key on the keyboard, shown in text: shortcuts in tooltips, menus, search fields and docs.

Also called: keyboard key, keyboard shortcut, shortcut, hotkey, keycap. Use it to: show a keyboard shortcut.

Version 0.1.0, stamp `2be603d0`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- A shortcut is one Kbd with keys, not several Kbds joined by "+": <Kbd keys={["mod", "shift", "P"]} />. There's no KbdGroup.
- Write "mod" for the command key: it shows ⌘ on a Mac and Ctrl elsewhere. Don't detect the platform or write ⌘ yourself; shift, alt, ctrl, enter, esc, tab, space, backspace and the arrows are named keys too.
- A single key as it reads can be children: <Kbd>Esc</Kbd>. Pass keys or children, not both.
- It takes the colour of the text around it, like an icon: put it in secondary or brighter text, and don't colour it. size="sm" is for a 16px line, as in a tooltip; Tooltip's shortcut prop draws one for you.
- Leave platform out in product UI: it's for docs and tests.
- It shows a key; it doesn't bind one. Not for code (that's Code from the code block) and not clickable.

## Rules

- Never put a Kbd in tertiary or disabled text. The rule check enforces it (rule 17).
- Write shortcuts with keys and named keys ("mod", "shift"), so each computer shows its own.
- className is for placement only (margin, and flex or grid placement); never colour, size or corners: it takes the colour of the text around it. The rule check enforces it (rule 22).

## Use

```tsx
import { Kbd } from "@/components/ui/kbd"

<p className="text-body-sm text-fg-secondary">
  Save with <Kbd keys={["mod", "S"]} />, close with <Kbd>Esc</Kbd>.
</p>
```

## Examples

### A hint under a search box

```tsx
import { Kbd } from "@/components/ui/kbd";

export function SearchHint() {
  return (
    <p className="flex items-center gap-1.5 text-body-sm text-fg-secondary">
      Press <Kbd keys={["mod", "K"]} /> to search from anywhere, <Kbd>Esc</Kbd> to close.
    </p>
  );
}
```

### A list of shortcuts

```tsx
import { Kbd } from "@/components/ui/kbd";

const shortcuts = [
  { does: "New note", keys: ["mod", "N"] },
  { does: "Find in note", keys: ["mod", "F"] },
  { does: "Next note", keys: ["alt", "down"] },
];

export function ShortcutList() {
  return (
    <dl className="flex max-w-form flex-col gap-related">
      {shortcuts.map((s) => (
        <div key={s.does} className="flex items-center justify-between text-body-sm text-fg-secondary">
          <dt>{s.does}</dt>
          <dd>
            <Kbd keys={s.keys} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md"` | `"md"` | md (the default) beside text; sm inside a tight 16px line, as in a tooltip. |
| `platform` | `"mac" \| "other"` |  | Only for docs and tests, to show one computer's keys. Leave it out in product UI. |
| `keys` | `(KeyName \| (string & {}))[]` |  | One key or a shortcut, shown side by side. Named keys show what this computer calls them: "mod" is ⌘ on a Mac and Ctrl elsewhere. Anything else shows as written. |

## Built in; don't rebuild

- Symbols carry a hidden full name, so a screen reader says "Command K", not the symbol.
- It's plain text to assistive technology, which is right: it isn't a control.
- Its text takes the colour around it. Keep that text secondary or brighter: tertiary drops below 4.5:1 on surfaces 2 to 4.

## Related

- Tooltip (`@/components/ui/tooltip`, guide `tooltip.md`): naming a control and its shortcut.
- Menu (`@/components/ui/dropdown-menu`, guide `dropdown-menu.md`): shortcuts beside menu items.
- Code block (`@/components/ui/code-block`, guide `code-block.md`): commands and code, not single keys.

Use something else:

- Showing code: inline code.
- A key people click: a Button with the Kbd inside it.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add kbd
```

It brings the theme and `lib/cn.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/kbd.tsx` and those files, and the theme's tokens into `app/globals.css`.

## Changes

- 0.1.0 (2026-11-06): First version, before the first release.
