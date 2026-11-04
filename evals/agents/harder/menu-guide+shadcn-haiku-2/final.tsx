"use client";

import * as React from "react";
import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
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

/*
 * The menu shows ⌘E and ⌘D, but the menu only displays shortcuts: the keys are bound here.
 * They act on this row alone, when focus is in it, so pressing them on one row doesn't run
 * every row's action.
 */
function useRowShortcuts(trigger: React.RefObject<HTMLButtonElement | null>, onEdit: () => void, onDuplicate: () => void) {
  React.useEffect(() => {
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    const mac = /mac|iphone|ipad/i.test(nav.userAgentData?.platform ?? nav.userAgent);
    const onKeyDown = (event: KeyboardEvent) => {
      const mod = mac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
      if (!mod || event.shiftKey || event.altKey) return;
      const row = trigger.current?.closest("[role='row'], li") ?? trigger.current;
      if (!row?.contains(document.activeElement)) return;
      const key = event.key.toLowerCase();
      if (key === "e") {
        event.preventDefault();
        onEdit();
      } else if (key === "d") {
        event.preventDefault();
        onDuplicate();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [trigger, onEdit, onDuplicate]);
}

export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;
  const [showHidden, setShowHidden] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortKey>("name");
  const trigger = React.useRef<HTMLButtonElement>(null);

  useRowShortcuts(trigger, onEdit, onDuplicate);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button ref={trigger} variant="ghost" icon={<Ellipsis />} label="More actions" />
      </DropdownMenuTrigger>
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
      <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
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
    </DropdownMenu>
  );
}
