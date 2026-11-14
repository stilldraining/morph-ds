"use client";

import * as React from "react";
import { Archive, Copy, Ellipsis, Link, Mail, Pencil, Share, Trash2 } from "lucide-react";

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

const sortLabels: Record<SortKey, string> = { name: "Name", date: "Date modified", size: "Size" };

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;
  const [showHidden, setShowHidden] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortKey>("name");

  // The shortcuts shown in the menu have to work outside it too: ⌘ on a Mac, Ctrl elsewhere.
  React.useEffect(() => {
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    const mac = /mac|iphone|ipad/i.test(nav.userAgentData?.platform ?? nav.userAgent);
    function onKeyDown(event: KeyboardEvent) {
      if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable='true']")) return;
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
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onEdit, onDuplicate]);

  return (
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
            <DropdownMenuItem icon={<Link />} onSelect={onCopyLink}>
              Copy link
            </DropdownMenuItem>
            <DropdownMenuItem icon={<Mail />} onSelect={onEmail}>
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
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          {(Object.keys(sortLabels) as SortKey[]).map((key) => (
            <DropdownMenuRadioItem key={key} value={key}>
              {sortLabels[key]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<Archive />} disabled description="Archiving isn't available yet">
          Archive
        </DropdownMenuItem>
        <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
