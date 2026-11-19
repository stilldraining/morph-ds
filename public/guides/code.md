# Code

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

A piece of code in a sentence or a table cell.

Also called: inline code, code span, monospace, code tag, lozenge. Use it to: name a command, file, prop or value in a sentence; show a type or a value in a table cell.

Version 0.1.0, stamp `e6184142`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- Use <Code>, not a bare <code> with classes of your own: the fill, corners and type come with it.
- It's no longer exported from @/components/ui/code-block: import it from @/components/ui/code.
- There's no variant: its one choice is tone (default, brand, secondary).
- A key on the keyboard is Kbd, not Code.

## Rules

- In a sentence, keep it to one per line: lozenges on stacked lines touch, so list several as a row of lozenges instead.
- Use tone for its role in a table (brand for types and values, secondary for a default), never to make it stand out.
- className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type. The rule check enforces it (rule 22).

## Use

```tsx
import { Code } from "@/components/ui/code"

<p>Call <Code>formatBytes()</Code> with a number of bytes.</p>
```

## Examples

### A sentence naming a command and a file

```tsx
import { Code } from "@/components/ui/code";

export function ResetNote() {
  return (
    <p className="max-w-reading text-body-md text-fg-secondary">
      Run <Code>npm run db:reset</Code> to start over. It reads the seed data from <Code>db/seed.sql</Code>.
    </p>
  );
}
```

### Types and defaults in a props table

```tsx
import { Code } from "@/components/ui/code";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const props = [
  { name: "size", type: '"sm" | "md"', fallback: '"md"' },
  { name: "disabled", type: "boolean", fallback: "false" },
];

export function PropsTable() {
  return (
    <Table aria-label="Props">
      <TableHeader>
        <TableRow>
          <TableHead>Prop</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Default</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.map((p) => (
          <TableRow key={p.name}>
            <TableCell>
              <Code>{p.name}</Code>
            </TableCell>
            <TableCell>
              <Code tone="brand">{p.type}</Code>
            </TableCell>
            <TableCell>
              <Code tone="secondary">{p.fallback}</Code>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `tone` | `"secondary" \| "default" \| "brand"` | `"default"` | default for code in text; brand for types and values in an API table; secondary for a default value. |

## Built in; don't rebuild

- It's a real <code> element: screen readers and search read it as text.

## Related

- Kbd (`@/components/ui/kbd`, guide `kbd.md`): keys, not code.
- Code block (`@/components/ui/code-block`, guide `code-block.md`): code on its own lines.
- Table (`@/components/ui/table`, guide `table.md`): types and values in cells.

Use something else:

- A command standing on its own, to copy: Command line.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add code
```

It brings the theme and `lib/cn.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/code.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-19): First version, before the first release: moved out of the Code block into its own file, components/ui/code.tsx.
