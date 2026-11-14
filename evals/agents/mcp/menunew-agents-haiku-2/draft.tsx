"use client";

import * as React from "react";
import { useState } from "react";
import { Copy, Ellipsis, Link, Mail, Pencil, Share, Trash2 } from "lucide-react";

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

const sortOptions = { name: "Name", date: "Date modified", size: "Size" } as const;
type SortKey = keyof typeof sortOptions;

// "mod" is ⌘ on a Mac and Ctrl elsewhere, so the shortcut checks the matching key.
const isMod = (event: React.KeyboardEvent) => (/mac|iphone|ipad/i.test(navigator.userAgent) ? event.metaKey : event.ctrlKey);

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [showHidden, setShowHidden] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("name");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        {/* The shortcuts bind on the trigger, so they work whenever this row's actions have focus, with the menu closed. */}
        <Button
          variant="ghost"
          size="sm"
          icon={<Ellipsis />}
          label="More actions"
          onKeyDown={(event) => {
            if (!isMod(event) || event.altKey || event.shiftKey) return;
            if (event.key.toLowerCase() === "e") {
              event.preventDefault();
              props.onEdit();
            }
            if (event.key.toLowerCase() === "d") {
              event.preventDefault();
              props.onDuplicate();
            }
          }}
        />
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
            <DropdownMenuItem icon={<Link />} onSelect={props.onCopyLink}>
              Copy link
            </DropdownMenuItem>
            <DropdownMenuItem icon={<Mail />} onSelect={props.onEmail}>
              Email
            </DropdownMenuItem>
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
            {(Object.keys(sortOptions) as SortKey[]).map((key) => (
              <DropdownMenuRadioItem key={key} value={key}>
                {sortOptions[key]}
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
