"use client";

import * as React from "react";
import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";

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

type SortKey = "name" | "date" | "size";

/**
 * The actions on one row of a file list. The menu shows ⌘E and ⌘D (Ctrl on other computers),
 * so those keys also work while focus is on this row's trigger.
 */
export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;
  const [showHidden, setShowHidden] = React.useState(false);
  const [sort, setSort] = React.useState<SortKey>("name");

  // "mod" is ⌘ on a Mac and Ctrl elsewhere; the menu only shows these keys, so they're bound here.
  const onKeyDown = (event: React.KeyboardEvent) => {
    const mac = /mac|iphone|ipad/i.test(navigator.userAgent);
    const mod = mac ? event.metaKey : event.ctrlKey;
    if (!mod || event.altKey || event.shiftKey) return;
    const key = event.key.toLowerCase();
    if (key !== "e" && key !== "d") return;
    event.preventDefault();
    (key === "e" ? onEdit : onDuplicate)();
  };

  return (
    <span className="inline-flex" onKeyDown={onKeyDown}>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" size="sm" icon={<Ellipsis />} label="More actions" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem icon={<Pencil />} shortcut={["mod", "E"]} onSelect={onEdit}>
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem icon={<Copy />} shortcut={["mod", "D"]} onSelect={onDuplicate}>
            Duplicate
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger icon={<Share />}>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem onSelect={onCopyLink}>Copy link</DropdownMenuItem>
              <DropdownMenuItem onSelect={onEmail}>Email</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>View</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={showHidden} onCheckedChange={setShowHidden}>
              Show hidden files
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date">Date modified</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>
          <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={onDelete}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}
