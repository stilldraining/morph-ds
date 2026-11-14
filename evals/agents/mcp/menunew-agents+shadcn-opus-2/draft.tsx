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

const sorts = { name: "Name", modified: "Date modified", size: "Size" } as const;
type Sort = keyof typeof sorts;

const isMac = () => /mac|iphone|ipad/i.test(navigator.userAgent);

/*
 * The menu only shows ⌘E and ⌘D, so they're bound here too. They act on this row: while
 * focus is anywhere in the row (or the row's menu is open), so one press doesn't edit every
 * file in the list.
 */
function useRowShortcuts(trigger: React.RefObject<HTMLElement | null>, open: boolean, keys: Record<string, () => void>) {
  const latest = React.useRef(keys);
  latest.current = keys;
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const mod = isMac() ? event.metaKey : event.ctrlKey;
      if (!mod || event.shiftKey || event.altKey) return;
      const run = latest.current[event.key.toLowerCase()];
      const el = trigger.current;
      if (!run || !el) return;
      const row = el.closest("tr, [role='row'], li") ?? el;
      const focused = document.activeElement;
      if (!open && !(focused && row.contains(focused))) return;
      event.preventDefault();
      run();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [trigger, open]);
}

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [open, setOpen] = React.useState(false);
  const [showHidden, setShowHidden] = React.useState(false);
  const [sort, setSort] = React.useState<Sort>("name");
  const trigger = React.useRef<HTMLButtonElement>(null);

  useRowShortcuts(trigger, open, {
    e: () => {
      setOpen(false);
      props.onEdit();
    },
    d: () => {
      setOpen(false);
      props.onDuplicate();
    },
  });

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger>
        <Button ref={trigger} variant="ghost" size="sm" icon={<Ellipsis />} label="More actions" />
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
  );
}
