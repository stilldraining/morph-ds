// Generated from components/ui/code.docs.ts by npm run guides:build: example 2, "Types and defaults in a props table". Don't edit.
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
