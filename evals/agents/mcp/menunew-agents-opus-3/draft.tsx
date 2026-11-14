"use client";

import { useEffect, useRef, useState } from "react";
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

const sortOptions = { name: "Name", modified: "Date modified", size: "Size" } as const;
type SortBy = keyof typeof sortOptions;

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [showHidden, setShowHidden] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const anchor = useRef<HTMLSpanElement>(null);
  const actions = useRef(props);
  actions.current = props;

  // The menu only shows the shortcuts; they work while focus is in this file's row.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const mod = navigator.platform.toLowerCase().includes("mac") ? event.metaKey : event.ctrlKey;
      if (!mod || event.shiftKey || event.altKey) return;
      const row = anchor.current?.closest("tr, [role='row'], li") ?? anchor.current?.parentElement;
      if (!row || !(document.activeElement instanceof Node) || !row.contains(document.activeElement)) return;
      const key = event.key.toLowerCase();
      if (key === "e") {
        event.preventDefault();
        actions.current.onEdit();
      } else if (key === "d") {
        event.preventDefault();
        actions.current.onDuplicate();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <span ref={anchor} className="contents">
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
          <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            {(Object.keys(sortOptions) as SortBy[]).map((option) => (
              <DropdownMenuRadioItem key={option} value={option}>
                {sortOptions[option]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem icon={<Archive />} disabled description="Archiving isn't available yet">
            Archive
          </DropdownMenuItem>
          <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={props.onDelete}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}
