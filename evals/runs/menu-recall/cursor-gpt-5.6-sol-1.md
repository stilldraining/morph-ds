```tsx
"use client";

import { useEffect, useState } from "react";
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
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type FileActionsProps = {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
};

type SortBy = "name" | "date-modified" | "size";

export function FileActions({
  onEdit,
  onDuplicate,
  onCopyLink,
  onEmail,
  onDelete,
}: FileActionsProps) {
  const [showHiddenFiles, setShowHiddenFiles] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const [shortcutModifier, setShortcutModifier] = useState("Ctrl+");

  // Shortcuts are displayed as menu hints rather than registered globally by every file row.
  useEffect(() => {
    if (/Mac|iPhone|iPad|iPod/.test(navigator.platform)) {
      setShortcutModifier("⌘");
    }
  }, []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="More actions"
        >
          <Ellipsis className="size-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onSelect={onEdit}>
          <Pencil className="size-4" aria-hidden="true" />
          Edit
          <DropdownMenuShortcut>
            {shortcutModifier}E
          </DropdownMenuShortcut>
        </DropdownMenuItem>

        <DropdownMenuItem onSelect={onDuplicate}>
          <Copy className="size-4" aria-hidden="true" />
          Duplicate
          <DropdownMenuShortcut>
            {shortcutModifier}D
          </DropdownMenuShortcut>
        </DropdownMenuItem>

        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Share className="size-4" aria-hidden="true" />
            Share
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem onSelect={onCopyLink}>
              Copy link
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={onEmail}>
              Email
            </DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuLabel>View</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={showHiddenFiles}
            onCheckedChange={(checked) =>
              setShowHiddenFiles(checked === true)
            }
          >
            Show hidden files
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>

        <DropdownMenuGroup>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={sortBy}
            onValueChange={(value) => setSortBy(value as SortBy)}
          >
            <DropdownMenuRadioItem value="name">
              Name
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date-modified">
              Date modified
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="size">
              Size
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem disabled>Archive</DropdownMenuItem>

        <DropdownMenuItem variant="destructive" onSelect={onDelete}>
          <Trash2 className="size-4" aria-hidden="true" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
