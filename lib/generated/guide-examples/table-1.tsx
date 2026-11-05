// Generated from components/ui/table.docs.ts by npm run guides:build: example 1, "Rows from data, numbers aligned to the end". Don't edit.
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
