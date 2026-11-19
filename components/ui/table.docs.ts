import type { ComponentDocs } from "@/lib/docs";

export const tableDocs: ComponentDocs = {
  name: "Table",
  summary: "Rows of facts to read across: props, keys, measurements, comparisons.",
  aliases: ["data list", "spec table", "key-value table", "comparison table", "responsive table", "stacked table"],
  jobs: ["show rows of facts to read across", "compare items side by side", "list props, keys or measurements", "show a table on a phone"],
  changes: [{ version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." }],
  use: [
    "Facts that line up in columns, read rather than acted on.",
    "Built like HTML: Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell.",
    `stack="form" or stack="4xl" stacks its rows when its own space is narrower than 480 or 896: each row becomes a block in the same frame. The row's TableHead leads, each cell sits beside its column's name (read from the TableHeader), a cell with stacked="text" reads below without a name (a description), and stacked="hide" leaves a cell out (a dash). Use 4xl when a prose column needs room.`,
  ],
  instead: [
    { when: "Laying out a page", use: "the layout roles and regions, never a table" },
    { when: "Rows people click, select, sort or page through", use: "Data table" },
    { when: "A few labelled values", use: "a list" },
  ],
  motion: {
    feeling: "Still. It's read, not touched.",
    moves: [],
    reduced: "Nothing changes: it never moves.",
    donts: ["Don't highlight rows under the pointer: nothing happens when they're clicked."],
  },
  keyboard: [],
  accessibility: [
    "Every table has a name: a TableCaption (hidden for screen readers only when a heading already names it) or an aria-label.",
    "Header cells say which way they label: columns in the header, rows at the start of a body row.",
    "Header labels use secondary text: tertiary drops below 4.5:1 on the header band from surface 3 up.",
    "A wide table scrolls sideways inside its frame, never the page, unless it stacks.",
    "Stacked, its parts say their table roles (a changed display can lose them in some screen readers), the header stays for screen readers, and the column names beside cells are hidden from them: the header already names each cell.",
  ],
  rules: [
    { rule: "Rows of data are always the Table, never a raw <table>, once the project has it.", checkedBy: 21 },
    { rule: "Every Table has a TableCaption or an aria-label.", checkedBy: 19 },
    { rule: "Don't use a table for layout." },
    { rule: "Code values in cells go in a Code lozenge; long descriptions in secondary text." },
    {
      rule: "className is for placement, widths, alignment (text-right for numbers) and secondary text in cells; never fills, edges, padding or type.",
      checkedBy: 22,
    },
  ],
  related: [
    { name: "Card", when: "One thing on its own, rather than many in rows" },
    { name: "Kbd", when: "Keys inside a keyboard table" },
  ],
  morph: ["Framed, open or filled", "Header band or a line", "Dividers or stripes", "Cell padding (density)"],
  preview: {
    controls: [
      {
        key: "stack",
        name: "Stacks",
        options: [
          {
            value: "none",
            label: "Never",
            explain: "No stack: in a space under 480px it keeps its columns and scrolls sideways inside its frame, never the page.",
          },
          {
            value: "form",
            label: "Below form",
            short: "Form",
            explain:
              'stack="form": in a space under 480px each row becomes a block. Its name leads, facts sit beside their column, the description reads below.',
          },
          {
            value: "4xl",
            label: "Below 4xl",
            short: "4XL",
            explain: 'stack="4xl": stacks under 896px, for a long prose column. This stage is narrower than that, so it\'s stacked already.',
          },
        ],
      },
    ],
    start: { stack: "form" },
    tools: {
      narrow: "A 320px space, as in a side panel: the table stacks or scrolls by its own width, not the screen's. The code doesn't change.",
    },
  },
  usage:
    'import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"\n\n<Table>\n  <TableCaption hidden>Team members</TableCaption>\n  <TableHeader>\n    <TableRow>\n      <TableHead>Name</TableHead>\n      <TableHead>Role</TableHead>\n    </TableRow>\n  </TableHeader>\n  <TableBody>\n    <TableRow>\n      <TableCell>Grace Hopper</TableCell>\n      <TableCell>Admin</TableCell>\n    </TableRow>\n  </TableBody>\n</Table>',
  notLike: [
    "Every Table is named (rule 19): a TableCaption, with hidden to give it to screen readers only, or an aria-label on Table.",
    "There's no TableFooter. Rows have no hover and aren't clickable: rows people click, select or sort are a data table (planned).",
    "TableHead sets its own scope (col in the header, row at the start of a body row). Don't add scope or role attributes.",
    "Its frame, header band, dividers, type and cell padding come with it. Don't add borders, bg-muted, text sizes or padding to its parts; className is for widths and alignment (text-right for numbers).",
    "It never squeezes below 480px: a narrower space scrolls it sideways inside its frame, or stacks its rows with stack. Don't wrap it in your own overflow container, and don't build a second list for phones: give the Table stack.",
    "It's for reading data, never for layout.",
  ],
  examples: [
    {
      title: "Rows from data, numbers aligned to the end",
      code: `import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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
}`,
    },
    {
      title: "A visible caption, and an action in each row's last cell",
      code: `"use client";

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
}`,
    },
    {
      title: "Stacked on a phone: names beside facts, the description below",
      code: `import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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
}`,
    },
  ],
};
