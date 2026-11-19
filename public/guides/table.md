# Table

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

Rows of facts to read across: props, keys, measurements, comparisons.

Also called: data list, spec table, key-value table, comparison table, responsive table, stacked table. Use it to: show rows of facts to read across; compare items side by side; list props, keys or measurements; show a table on a phone.

Version 0.1.0, stamp `2338525d`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- Every Table is named (rule 19): a TableCaption, with hidden to give it to screen readers only, or an aria-label on Table.
- There's no TableFooter. Rows have no hover and aren't clickable: rows people click, select or sort are a data table (planned).
- TableHead sets its own scope (col in the header, row at the start of a body row). Don't add scope or role attributes.
- Its frame, header band, dividers, type and cell padding come with it. Don't add borders, bg-muted, text sizes or padding to its parts; className is for widths and alignment (text-right for numbers).
- It never squeezes below 480px: a narrower space scrolls it sideways inside its frame, or stacks its rows with stack. Don't wrap it in your own overflow container, and don't build a second list for phones: give the Table stack.
- It's for reading data, never for layout.

## Rules

- Rows of data are always the Table, never a raw <table>, once the project has it. The rule check enforces it (rule 21).
- Every Table has a TableCaption or an aria-label. The rule check enforces it (rule 19).
- Don't use a table for layout.
- Code values in cells go in a Code lozenge; long descriptions in secondary text.
- className is for placement, widths, alignment (text-right for numbers) and secondary text in cells; never fills, edges, padding or type. The rule check enforces it (rule 22).

## Use

```tsx
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

<Table>
  <TableCaption hidden>Team members</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Role</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Grace Hopper</TableCell>
      <TableCell>Admin</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Examples

### Rows from data, numbers aligned to the end

```tsx
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Deploy = { id: string; branch: string; took: string; when: string };

export function DeployTable({ deploys }: { deploys: Deploy[] }) {
  return (
    <Table>
      <TableCaption hidden>Deploys this week</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Branch</TableHead>
          <TableHead>When</TableHead>
          <TableHead className="text-right">Took</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deploys.map((d) => (
          <TableRow key={d.id}>
            <TableHead>{d.branch}</TableHead>
            <TableCell>{d.when}</TableCell>
            <TableCell className="text-right">{d.took}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

### A visible caption, and an action in each row's last cell

```tsx
"use client";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Key = { id: string; name: string; created: string };

export function ApiKeys({ keys, onRevoke }: { keys: Key[]; onRevoke: (id: string) => void }) {
  return (
    <Table>
      <TableCaption>Keys that can reach the API</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Created</TableHead>
          <TableHead className="text-right">Revoke</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {keys.map((k) => (
          <TableRow key={k.id}>
            <TableCell>{k.name}</TableCell>
            <TableCell>{k.created}</TableCell>
            <TableCell className="text-right">
              <Button variant="ghost" size="xs" onClick={() => onRevoke(k.id)}>
                Revoke {k.name}
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

### Stacked on a phone: names beside facts, the description below

```tsx
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Role = { name: string; members: number; access: string; can: string };

export function RolesTable({ roles }: { roles: Role[] }) {
  return (
    <Table stack="form">
      <TableCaption hidden>Roles in this workspace</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Role</TableHead>
          <TableHead>Members</TableHead>
          <TableHead>Access</TableHead>
          <TableHead>What they can do</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {roles.map((r) => (
          <TableRow key={r.name}>
            <TableHead>{r.name}</TableHead>
            <TableCell>{r.members}</TableCell>
            <TableCell>{r.access}</TableCell>
            <TableCell stacked="text" className="text-fg-secondary">
              {r.can}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

## Props

### Table

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `stack` | `"form" \| "4xl"` |  | Where the rows stack, by the width of the table's space: below "form" (480, where it would start to scroll) or "4xl" (896, for a long prose column). Stacked, each row is a block in the same frame: its header cell leads, other cells sit beside their column's name, and text cells read below. Left out, it never stacks and scrolls sideways instead. |

### TableCaption

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `hidden` | `boolean` | `false` | Read by screen readers only, when a heading above already names the table. |

### TableCell

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `stacked` | `"label" \| "text" \| "hide"` |  | In a stacked table: "label" (the default) sits beside its column's name, "text" reads below the row's facts without one (a description), "hide" is left out (a dash, or what the row already says). |
| `label` | `string` |  | In a stacked table: the column's name beside the cell. Read from the TableHeader written inside the Table; give it when the header is built elsewhere. |

## Built in; don't rebuild

- Every table has a name: a TableCaption (hidden for screen readers only when a heading already names it) or an aria-label.
- Header cells say which way they label: columns in the header, rows at the start of a body row.
- Header labels use secondary text: tertiary drops below 4.5:1 on the header band from surface 3 up.
- A wide table scrolls sideways inside its frame, never the page, unless it stacks.
- Stacked, its parts say their table roles (a changed display can lose them in some screen readers), the header stays for screen readers, and the column names beside cells are hidden from them: the header already names each cell.

## Related

- Card (`@/components/ui/card`, guide `card.md`): one thing on its own, rather than many in rows.
- Kbd (`@/components/ui/kbd`, guide `kbd.md`): keys inside a keyboard table.

Use something else:

- Laying out a page: the layout roles and regions, never a table.
- Rows people click, select, sort or page through: Data table, which is planned; until then, a Table with its controls (a SegmentedControl or a Menu to sort and filter) above it and a row's actions in its last cell.
- A few labelled values: a list.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add table
```

It brings the theme and `lib/cn.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/table.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-06): First version, before the first release.
