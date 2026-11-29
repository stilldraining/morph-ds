"use client";

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, type TableStack } from "@/components/ui/table";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * A table has no states: its rows don't respond to the pointer. What its own code responds
 * to is where it stacks (the stack prop) and the width of its space, which the rail's Narrow
 * tool changes. So the stage is one fixed table, as wide as reading text, on a tall stage: two
 * rows, each with a name, two facts and a description, the most a stacked row has to show.
 */
const roles = [
  { name: "Owner", members: "1", access: "Full", can: "Everything, including billing and deleting the workspace." },
  { name: "Member", members: "24", access: "Use", can: "Work in the projects they're added to." },
];
const columns = ["Role", "Members", "Access", "What they can do"];

function render(s: PreviewState) {
  const stack = s.stack === "none" ? undefined : (s.stack as TableStack);
  return (
    <div className="w-full max-w-reading">
      <Table stack={stack}>
        <TableCaption hidden>Roles in this workspace</TableCaption>
        <TableHeader>
          <TableRow>
            {columns.map((c) => (
              <TableHead key={c}>{c}</TableHead>
            ))}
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
    </div>
  );
}

const open = (indent: number, name: string, attrs: Token[] = []): Token[] => [
  [`${" ".repeat(indent)}<`, "plain"],
  [name, "constant"],
  ...attrs,
  [">", "plain"],
];
const close = (indent: number, name: string): Token[] => [
  [`${" ".repeat(indent)}</`, "plain"],
  [name, "constant"],
  [">", "plain"],
];
const attr = (key: string, value?: string): Token[] => [
  [" ", "plain"],
  [key, "function"],
  ...(value === undefined
    ? []
    : ([
        ["=", "keyword"],
        [`"${value}"`, "string"],
      ] as Token[])),
];
const line = (indent: number, name: string, text: string, attrs: Token[] = []): Token[] => [...open(indent, name, attrs), [text, "plain"], ...close(0, name)];

/** The example code: the table written out, rows from data. The stack prop is the only thing that changes. */
function code(s: PreviewState): Token[][] {
  return [
    [
      ["import", "keyword"],
      [" { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"@/components/ui/table"', "string"],
    ],
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["RolesTable", "function"],
      ["({ roles }: { roles: Role[] }) {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    open(4, "Table", s.stack === "none" ? [] : attr("stack", s.stack)),
    line(6, "TableCaption", "Roles in this workspace", attr("hidden")),
    open(6, "TableHeader"),
    open(8, "TableRow"),
    ...columns.map((c) => line(10, "TableHead", c)),
    close(8, "TableRow"),
    close(6, "TableHeader"),
    open(6, "TableBody"),
    [["        {roles.map((r) => (", "plain"]],
    open(10, "TableRow", [
      [" ", "plain"],
      ["key", "function"],
      ["={r.name}", "plain"],
    ]),
    line(12, "TableHead", "{r.name}"),
    line(12, "TableCell", "{r.members}"),
    line(12, "TableCell", "{r.access}"),
    line(12, "TableCell", "{r.can}", [...attr("stacked", "text"), ...attr("className", "text-fg-secondary")]),
    close(10, "TableRow"),
    [["        ))}", "plain"]],
    close(6, "TableBody"),
    close(4, "Table"),
    [["  )", "plain"]],
    [["}", "plain"]],
  ];
}

export const tablePreview: ComponentPreview = {
  render,
  code,
  file: "roles-table.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  tall: true,
  dock: [{ key: "stack", kind: "letters", letters: { none: "Never", form: "Form", "4xl": "4XL" } }],
};
