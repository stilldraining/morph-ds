// Generated from components/ui/table.docs.ts by npm run guides:build: example 2, "A visible caption, and an action in each row's last cell". Don't edit.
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
