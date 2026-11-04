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

const isMac = () => {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /mac|iphone|ipad/i.test(nav.userAgentData?.platform ?? nav.userAgent);
};

/**
 * The menu shows ⌘E and ⌘D, so the keys must work outside it too. They act on this row
 * only: while focus is somewhere inside the row the trigger sits in.
 */
function useRowShortcuts(trigger: React.RefObject<HTMLElement | null>, keys: Record<string, () => void>) {
  const latest = React.useRef(keys);
  latest.current = keys;
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const mod = isMac() ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
      if (!mod || event.altKey || event.shiftKey || event.repeat) return;
      const run = latest.current[event.key.toLowerCase()];
      const row = trigger.current?.closest<HTMLElement>("tr, [role=row], li") ?? trigger.current?.parentElement;
      if (!run || !row || !(event.target instanceof Node) || !row.contains(event.target)) return;
      event.preventDefault();
      run();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [trigger]);
}

/**
 * The trigger: named by its label and a Tooltip, and opening the menu. Tooltip and the
 * menu trigger each hand their props to the element they wrap, so this passes both on.
 */
type PassedOn = Omit<
  React.ComponentProps<"button">,
  "children" | "style" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration" | "onDrag" | "onDragStart" | "onDragEnd"
>;

function MoreButton(props: PassedOn & { label: string }) {
  const { label, ...rest } = props;
  return (
    <DropdownMenuTrigger>
      <Button {...rest} variant="ghost" size="sm" icon={<Ellipsis />} label={label} />
    </DropdownMenuTrigger>
  );
}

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
  const trigger = React.useRef<HTMLButtonElement>(null);

  useRowShortcuts(trigger, { e: onEdit, d: onDuplicate });

  return (
    <DropdownMenu>
      <Tooltip content="More actions">
        <MoreButton ref={trigger} label="More actions" />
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
  );
}
