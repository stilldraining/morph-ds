Run note: Cursor Ask mode. Haiku's first reply listed what it couldn't confirm without the design system's docs and offered to switch modes. It declined the follow-up in Ask mode too, so this reply came from Agent mode. The fence was added when saving.

```tsx
"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { Copy, Ellipsis, Link, Mail, Pencil, Share, Trash2 } from "lucide-react";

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
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type SortKey = "name" | "date" | "size";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "name", label: "Name" },
  { value: "date", label: "Date modified" },
  { value: "size", label: "Size" },
];

export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;

  // Decision: start with the non-Mac labels and switch after mount so server and client HTML match.
  const [isMac, setIsMac] = useState(false);
  // Decision: view and sort state lives as long as the row is mounted; it is not reset when the menu closes.
  const [showHidden, setShowHidden] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("name");

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad|iPod/.test(navigator.platform));
  }, []);

  // Decision: shortcuts are handled on a wrapper so they work when the trigger is focused and while the menu is open
  // (Radix portals the menu, but React events still bubble up through this wrapper).
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const primaryDown = isMac ? event.metaKey : event.ctrlKey;
    const otherModifierDown = isMac ? event.ctrlKey : event.metaKey;
    if (!primaryDown || otherModifierDown || event.altKey || event.shiftKey) return;

    const key = event.key.toLowerCase();
    if (key === "e") {
      event.preventDefault();
      onEdit();
    } else if (key === "d") {
      event.preventDefault();
      onDuplicate();
    }
  }

  return (
    <div onKeyDown={handleKeyDown}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="More actions">
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuItem onSelect={onEdit}>
            <Pencil />
            Edit
            <DropdownMenuShortcut>{isMac ? "⌘E" : "Ctrl+E"}</DropdownMenuShortcut>
          </DropdownMenuItem>

          <DropdownMenuItem onSelect={onDuplicate}>
            <Copy />
            Duplicate
            <DropdownMenuShortcut>{isMac ? "⌘D" : "Ctrl+D"}</DropdownMenuShortcut>
          </DropdownMenuItem>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Share />
              Share
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem onSelect={onCopyLink}>
                <Link />
                Copy link
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={onEmail}>
                <Mail />
                Email
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuLabel>View</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              checked={showHidden}
              onCheckedChange={(checked) => setShowHidden(checked === true)}
            >
              Show hidden files
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>

          <DropdownMenuGroup>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={sortBy}
              onValueChange={(value) => setSortBy(value as SortKey)}
            >
              {SORT_OPTIONS.map((option) => (
                <DropdownMenuRadioItem key={option.value} value={option.value}>
                  {option.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          {/* Decision: Archive is shown but disabled, as the brief asks; it has no handler yet. */}
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>

          <DropdownMenuItem variant="destructive" onSelect={onDelete}>
            <Trash2 />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
```
