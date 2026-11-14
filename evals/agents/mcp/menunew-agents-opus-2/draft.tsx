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

const sorts = { name: "Name", modified: "Date modified", size: "Size" } as const;
type Sort = keyof typeof sorts;

/** ⌘ on a Mac, Ctrl elsewhere: the key Kbd shows for "mod". */
function isMac() {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /mac|iphone|ipad/i.test(nav.userAgentData?.platform ?? nav.userAgent);
}

/*
 * The menu only shows ⌘E and ⌘D, so bind them here. A list has one of these per row,
 * so a shortcut acts on the row that holds focus, never on every row at once.
 */
function useRowShortcuts(trigger: React.RefObject<HTMLElement | null>, keys: Record<string, () => void>) {
  const latest = useRef(keys);
  latest.current = keys;
  useEffect(() => {
    const mac = isMac();
    const onKeyDown = (event: KeyboardEvent) => {
      if ((mac ? !event.metaKey : !event.ctrlKey) || event.altKey || event.shiftKey) return;
      const action = latest.current[event.key.toLowerCase()];
      const row = trigger.current?.closest('[role="row"], tr, li') ?? trigger.current?.parentElement;
      if (!action || !row || !(document.activeElement instanceof Node) || !row.contains(document.activeElement)) return;
      event.preventDefault();
      action();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [trigger]);
}

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [showHidden, setShowHidden] = useState(false);
  const [sort, setSort] = useState<Sort>("name");
  const trigger = useRef<HTMLButtonElement>(null);
  useRowShortcuts(trigger, { e: props.onEdit, d: props.onDuplicate });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button ref={trigger} variant="ghost" icon={<Ellipsis />} label="More actions" />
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
        <DropdownMenuItem disabled description="Archiving isn't available yet">
          Archive
        </DropdownMenuItem>
        <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={props.onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
