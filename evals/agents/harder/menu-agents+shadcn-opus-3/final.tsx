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

/**
 * The icon-only trigger: named, with a tooltip. The menu's props and ref pass straight
 * to the Button, so the tooltip and the menu both attach to the same element.
 */
function MoreActionsButton(props: Omit<React.ComponentPropsWithRef<"button">, "children">) {
  return (
    <Tooltip content="More actions">
      <Button {...props} variant="ghost" size="sm" icon={<Ellipsis />} label="More actions" />
    </Tooltip>
  );
}

/** The same test Kbd uses to show ⌘ or Ctrl, so the keys that work are the keys shown. */
const isMac = () => {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /mac|iphone|ipad/i.test(nav.userAgentData?.platform ?? nav.userAgent);
};

export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;
  const [showHidden, setShowHidden] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortBy>("name");
  const anchor = React.useRef<HTMLSpanElement>(null);

  // The menu only shows the shortcuts; they work from anywhere in this file's row, so
  // other rows' menus don't answer to them too.
  const actions = React.useRef({ onEdit, onDuplicate });
  actions.current = { onEdit, onDuplicate };
  React.useEffect(() => {
    const row = anchor.current?.closest<HTMLElement>("tr, [role=row], li") ?? anchor.current?.parentElement;
    if (!row) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const mod = isMac() ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
      if (!mod || event.altKey || event.shiftKey) return;
      const key = event.key.toLowerCase();
      if (key === "e") actions.current.onEdit();
      else if (key === "d") actions.current.onDuplicate();
      else return;
      event.preventDefault();
    };
    row.addEventListener("keydown", onKeyDown);
    return () => row.removeEventListener("keydown", onKeyDown);
  }, []);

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
