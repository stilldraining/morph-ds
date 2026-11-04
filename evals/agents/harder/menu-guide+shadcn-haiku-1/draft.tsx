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

/** The actions on one row of a file list: a ghost More button that opens the menu, and its shortcuts. */
export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;
  const [showHidden, setShowHidden] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortKey>("name");

  // The menu only shows the shortcuts, so they're bound here too: ⌘ on a Mac, Ctrl elsewhere.
  // They work while focus is on this row, so one keypress doesn't fire every row's action.
  const onKeyDown = (event: React.KeyboardEvent) => {
    const mac = /mac|iphone|ipad/i.test(navigator.userAgent);
    const mod = mac ? event.metaKey : event.ctrlKey;
    if (!mod || event.altKey || event.shiftKey) return;
    const key = event.key.toLowerCase();
    if (key === "e") {
      event.preventDefault();
      onEdit();
    } else if (key === "d") {
      event.preventDefault();
      onDuplicate();
    }
  };

  return (
    <div className="contents" onKeyDown={onKeyDown}>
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
          <DropdownMenuGroup>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
              <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="date">Date modified</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>
          <DropdownMenuItem icon={<Trash2 />} variant="danger" onSelect={onDelete}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
