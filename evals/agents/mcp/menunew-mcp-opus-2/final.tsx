"use client";

import { useEffect, useRef, useState } from "react";
import { Archive, Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";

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

const sorts = { name: "Name", modified: "Date modified", size: "Size" } as const;
type Sort = keyof typeof sorts;

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [showHidden, setShowHidden] = useState(false);
  const [sort, setSort] = useState<Sort>("name");
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);

  // The menu only shows ⌘E and ⌘D; they work while focus is in this file's row, or while its menu is open.
  const latest = useRef({ props, open });
  latest.current = { props, open };
  useEffect(() => {
    const isMac = /mac|iphone|ipad/i.test(navigator.userAgent);
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(isMac ? e.metaKey : e.ctrlKey) || e.shiftKey || e.altKey) return;
      const row = anchor.current?.closest("tr, li, [role='row']") ?? anchor.current;
      const inRow = row instanceof Node && e.target instanceof Node && row.contains(e.target);
      if (!inRow && !latest.current.open) return;
      const key = e.key.toLowerCase();
      if (key === "e") {
        e.preventDefault();
        setOpen(false);
        latest.current.props.onEdit();
      } else if (key === "d") {
        e.preventDefault();
        setOpen(false);
        latest.current.props.onDuplicate();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <span ref={anchor} className="inline-flex">
      <DropdownMenu open={open} onOpenChange={setOpen}>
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
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            {(Object.keys(sorts) as Sort[]).map((s) => (
              <DropdownMenuRadioItem key={s} value={s}>
                {sorts[s]}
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
