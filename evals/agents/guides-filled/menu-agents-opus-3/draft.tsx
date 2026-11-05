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

const sorts = { name: "Name", modified: "Date modified", size: "Size" } as const;
type Sort = keyof typeof sorts;

/** ⌘ on a Mac, Ctrl elsewhere, with no other modifier held. */
function isMod(event: KeyboardEvent) {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const mac = /mac|iphone|ipad/i.test(nav.userAgentData?.platform ?? nav.userAgent);
  const mod = mac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
  return mod && !event.shiftKey && !event.altKey;
}

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const [showHidden, setShowHidden] = useState(false);
  const [sort, setSort] = useState<Sort>("name");
  const anchor = useRef<HTMLSpanElement>(null);
  const latest = useRef({ props, open });
  latest.current = { props, open };

  // The menu only shows the shortcuts; they work while focus is in this file's row or its open menu.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || !isMod(event) || !anchor.current) return;
      const action = { e: latest.current.props.onEdit, d: latest.current.props.onDuplicate }[event.key.toLowerCase()];
      if (!action) return;
      const row = anchor.current.closest('tr, [role="row"], li') ?? anchor.current;
      if (!latest.current.open && !(event.target instanceof Node && row.contains(event.target))) return;
      event.preventDefault();
      setOpen(false);
      action();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <span ref={anchor} className="contents">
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
