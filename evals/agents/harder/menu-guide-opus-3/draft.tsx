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
import { Tooltip } from "@/components/ui/tooltip";

type SortBy = "name" | "modified" | "size";

export type FileActionsProps = {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
};

/**
 * The trigger: an icon-only ghost Button, named and with a Tooltip. DropdownMenuTrigger hands
 * its props (handlers, aria and ref) to this component, which passes them on to the Button.
 */
function MoreActionsButton(props: Omit<React.ComponentProps<"button">, "children" | "style" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration" | "onDrag" | "onDragStart" | "onDragEnd">) {
  return (
    <Tooltip content="More actions">
      <Button {...props} variant="ghost" size="sm" icon={<Ellipsis />} label="More actions" />
    </Tooltip>
  );
}

/**
 * A shortcut shown in the menu must also work outside it. These work while focus is in the
 * row that holds the menu (a table row, a role="row" or a list item), so each row's keys act
 * on its own file. "mod" is ⌘ on a Mac and Ctrl elsewhere, as Kbd shows it.
 */
function useRowShortcuts(anchor: React.RefObject<HTMLElement | null>, bindings: Record<string, () => void>) {
  const latest = React.useRef(bindings);
  latest.current = bindings;
  React.useEffect(() => {
    const el = anchor.current;
    const row = el?.closest<HTMLElement>("tr, [role=row], li") ?? el?.parentElement;
    if (!row) return;
    const mac = /mac|iphone|ipad/i.test(navigator.userAgent);
    const onKeyDown = (event: KeyboardEvent) => {
      const mod = mac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
      if (!mod || event.shiftKey || event.altKey) return;
      const action = latest.current[event.key.toLowerCase()];
      if (!action) return;
      event.preventDefault();
      action();
    };
    row.addEventListener("keydown", onKeyDown);
    return () => row.removeEventListener("keydown", onKeyDown);
  }, [anchor]);
}

export function FileActions({ onEdit, onDuplicate, onCopyLink, onEmail, onDelete }: FileActionsProps) {
  const [showHidden, setShowHidden] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortBy>("name");
  const anchor = React.useRef<HTMLSpanElement>(null);
  useRowShortcuts(anchor, { e: onEdit, d: onDuplicate });

  return (
    <span ref={anchor} className="contents">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <MoreActionsButton />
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
          <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="modified">Date modified</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem icon={<Archive />} disabled>
            Archive
          </DropdownMenuItem>
          <DropdownMenuItem icon={<Trash2 />} variant="danger" onSelect={onDelete}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}
