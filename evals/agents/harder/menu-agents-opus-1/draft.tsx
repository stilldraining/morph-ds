"use client";

import * as React from "react";
import { Archive, Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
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

const isMac = () => {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /mac|iphone|ipad/i.test(nav.userAgentData?.platform ?? nav.userAgent);
};

/**
 * The icon-only trigger, named by its label and a tooltip. It passes on what the menu's
 * trigger gives it (ref, handlers, aria), so the menu and the tooltip share one Button.
 */
function MoreActionsButton(props: Omit<ButtonProps, "variant" | "icon" | "label" | "children">) {
  return (
    <Tooltip content="More actions">
      <Button {...props} variant="ghost" size="sm" icon={<Ellipsis />} label="More actions" />
    </Tooltip>
  );
}

/**
 * The actions menu on a row in a file list. Its shortcuts work outside the menu too:
 * ⌘E / Ctrl+E edits and ⌘D / Ctrl+D duplicates while focus is in this row, or while the
 * menu is open.
 */
export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;
  const [open, setOpen] = React.useState(false);
  const [showHidden, setShowHidden] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortBy>("name");
  const anchor = React.useRef<HTMLSpanElement>(null);

  // The latest handlers, so the listener needn't be rebound when they change.
  const actions = React.useRef({ onEdit, onDuplicate });
  actions.current = { onEdit, onDuplicate };

  React.useEffect(() => {
    const el = anchor.current;
    if (!el) return;
    const row = el.closest<HTMLElement>('tr, [role="row"], li') ?? el.parentElement ?? el;
    const mac = isMac();
    const onKeyDown = (event: KeyboardEvent) => {
      const mod = mac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
      if (!mod || event.shiftKey || event.altKey || event.repeat) return;
      const focus = document.activeElement;
      if (!open && !(focus && row.contains(focus))) return;
      const key = event.key.toLowerCase();
      const run = key === "e" ? actions.current.onEdit : key === "d" ? actions.current.onDuplicate : null;
      if (!run) return;
      // Ctrl+D and Ctrl+E belong to the browser otherwise (bookmark, search).
      event.preventDefault();
      setOpen(false);
      run();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <span ref={anchor} className="contents">
      <DropdownMenu open={open} onOpenChange={setOpen}>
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
