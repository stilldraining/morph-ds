// Generated from components/ui/table.docs.ts by npm run guides:build: example 3, "Stacked on a phone: names beside facts, the description below". Don't edit.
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
