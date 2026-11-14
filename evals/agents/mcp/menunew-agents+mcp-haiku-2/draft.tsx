"use client";

import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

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

const sortLabels = { name: "Name", date: "Date modified", size: "Size" } as const;
type SortKey = keyof typeof sortLabels;

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [showHidden, setShowHidden] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("name");

  // The menu only shows these shortcuts, so bind them here as well.
  useEffect(() => {
    const isMac = /mac|iphone|ipad/i.test(navigator.userAgent);
    function onKeyDown(event: KeyboardEvent) {
      const modifier = isMac ? event.metaKey : event.ctrlKey;
      if (!modifier) return;
      const key = event.key.toLowerCase();
      if (key === "e") {
        event.preventDefault();
        props.onEdit();
      } else if (key === "d") {
        event.preventDefault();
        props.onDuplicate();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [props.onEdit, props.onDuplicate]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" icon={<Ellipsis />} label="More actions" />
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
          <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
            {(Object.keys(sortLabels) as SortKey[]).map((key) => (
              <DropdownMenuRadioItem key={key} value={key}>
                {sortLabels[key]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>Archive</DropdownMenuItem>
        <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={props.onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
