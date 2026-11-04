"use client";

import * as React from "react";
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
import { Tooltip } from "@/components/ui/tooltip";

type SortBy = "name" | "modified" | "size";

export type FileActionsProps = {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
};

// What the tooltip hands on: the button's own attributes, less those Button keeps for itself.
type TriggerProps = Omit<
  React.ComponentProps<"button">,
  "children" | "className" | "style" | "disabled" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration" | "onDrag" | "onDragStart" | "onDragEnd"
>;

/**
 * The menu's Button. Tooltip and the menu each hand their props to the element they wrap,
 * so this passes the tooltip's on to the trigger and both reach the one <button>.
 */
function MoreActionsButton(props: TriggerProps) {
  return (
    <DropdownMenuTrigger>
      <Button {...props} variant="ghost" size="sm" icon={<Ellipsis />} label="More actions" />
    </DropdownMenuTrigger>
  );
}

/**
 * The actions menu on a row in a file list. Its shortcuts work while focus is in the row,
 * menu closed or open, so each row's keys act on its own file.
 */
export function FileActions({ onEdit, onDuplicate, onCopyLink, onEmail, onDelete }: FileActionsProps) {
  const [showHidden, setShowHidden] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortBy>("name");
  const anchor = React.useRef<HTMLSpanElement>(null);

  // The menu only shows the shortcuts; they're bound here, on the row that holds the menu.
  const handlers = React.useRef({ onEdit, onDuplicate });
  handlers.current = { onEdit, onDuplicate };
  React.useEffect(() => {
    const row = anchor.current?.closest<HTMLElement>('tr, [role="row"], li') ?? anchor.current?.parentElement;
    if (!row) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const mac = /mac|iphone|ipad/i.test(navigator.userAgent);
      const mod = mac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
      if (!mod || event.shiftKey || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === "e") handlers.current.onEdit();
      else if (key === "d") handlers.current.onDuplicate();
      else return;
      event.preventDefault();
    };
    row.addEventListener("keydown", onKeyDown);
    return () => row.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <span ref={anchor} className="contents">
      <DropdownMenu>
        <Tooltip content="More actions">
          <MoreActionsButton />
        </Tooltip>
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
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>
          <DropdownMenuItem icon={<Trash2 />} variant="danger" onSelect={onDelete}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}
