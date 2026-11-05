// Generated from components/ui/dropdown-menu.docs.ts by npm run guides:build: example 1, "A row's actions: icons, a shortcut, a submenu and a danger item". Don't edit.
"use client";

import { Copy, Ellipsis, FolderInput, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Folder = { id: string; name: string };

export function NoteActions(props: { folders: Folder[]; canDelete: boolean; onRename: () => void; onCopy: () => void; onMove: (folder: string) => void; onDelete: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="sm" icon={<Ellipsis />} label="Note actions" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem icon={<Pencil />} shortcut={["F2"]} onSelect={props.onRename}>
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />} onSelect={props.onCopy}>
          Make a copy
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger icon={<FolderInput />}>Move to</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {props.folders.map((f) => (
              <DropdownMenuItem key={f.id} onSelect={() => props.onMove(f.id)}>
                {f.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" icon={<Trash2 />} disabled={!props.canDelete} description={props.canDelete ? undefined : "Only the note's owner can delete it"} onSelect={props.onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
