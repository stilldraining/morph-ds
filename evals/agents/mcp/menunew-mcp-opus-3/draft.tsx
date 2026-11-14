"use client";

import { useEffect, useRef, useState } from "react";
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

const sortOptions = { name: "Name", modified: "Date modified", size: "Size" } as const;
type SortBy = keyof typeof sortOptions;

function isMac() {
  return typeof navigator !== "undefined" && /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent);
}

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [showHidden, setShowHidden] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const anchor = useRef<HTMLSpanElement>(null);
  const handlers = useRef(props);
  handlers.current = props;

  // The menu only shows ⌘E and ⌘D; bind them on the row this menu belongs to,
  // so they work whenever focus is inside that row.
  useEffect(() => {
    const el = anchor.current;
    const row = el?.closest<HTMLElement>("[role=row], tr, li") ?? el;
    if (!row) return;
    const mac = isMac();
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = mac ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.metaKey;
      if (!mod || e.shiftKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "e") {
        e.preventDefault();
        handlers.current.onEdit();
      } else if (key === "d") {
        e.preventDefault();
        handlers.current.onDuplicate();
      }
    };
    row.addEventListener("keydown", onKeyDown);
    return () => row.removeEventListener("keydown", onKeyDown);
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
          <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            {(Object.keys(sortOptions) as SortBy[]).map((s) => (
              <DropdownMenuRadioItem key={s} value={s}>
                {sortOptions[s]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled description="Archiving isn't available yet">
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
