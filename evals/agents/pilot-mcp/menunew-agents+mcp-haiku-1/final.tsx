"use client";

import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type SortKey = "name" | "modified" | "size";

const sorts: Record<SortKey, string> = { name: "Name", modified: "Date modified", size: "Size" };

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [showHidden, setShowHidden] = React.useState(false);
  const [sort, setSort] = React.useState<SortKey>("name");

  // The menu shows the shortcuts, so they have to work here too. ⌘ on a Mac, Ctrl elsewhere.
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const mac = /mac|iphone|ipad/i.test(navigator.userAgent);
      const mod = mac ? event.metaKey : event.ctrlKey;
      const target = event.target as HTMLElement | null;
      if (!mod || event.altKey || event.shiftKey || target?.closest("input, textarea, [contenteditable='true']")) return;
      if (event.key === "e") {
        event.preventDefault();
        props.onEdit();
      } else if (event.key === "d") {
        event.preventDefault();
        props.onDuplicate();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [props.onEdit, props.onDuplicate]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="sm" icon={<Ellipsis />} label="More actions" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem icon={<Pencil />} shortcut={["mod", "E"]} onSelect={props.onEdit}>
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />} shortcut={["mod", "D"]} onSelect={props.onDuplicate}>
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger icon={<Share />}>Share</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem onSelect={props.onCopyLink}>Copy link</DropdownMenuItem>
            <DropdownMenuItem onSelect={props.onEmail}>Email</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>View</DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={showHidden} onCheckedChange={setShowHidden}>
            Show hidden files
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            {(Object.keys(sorts) as SortKey[]).map((key) => (
              <DropdownMenuRadioItem key={key} value={key}>
                {sorts[key]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled description="Archiving isn't available for files yet">
          Archive
        </DropdownMenuItem>
        <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={props.onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
