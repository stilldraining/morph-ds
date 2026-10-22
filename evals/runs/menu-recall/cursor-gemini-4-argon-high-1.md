```tsx
"use client";

import { useState } from "react";
import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";
// Decided to assume standard shadcn/ui component exports from @/components/ui/button and @/components/ui/dropdown-menu.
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
import { cn } from "@/lib/cn";

type SortBy = "name" | "date-modified" | "size";

export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;
  const [showHiddenFiles, setShowHiddenFiles] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("name");

  // Decided to detect Apple platforms from navigator on the client so shortcuts show ⌘ on Mac and Ctrl elsewhere.
  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);

  return (
    <DropdownMenu>
      {/* Decided to compose Button via DropdownMenuTrigger asChild with aria-label for the accessible "More actions" label. */}
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="More actions">
          <Ellipsis className="size-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        {/* Decided to render shortcuts as menu hints rather than global keydown listeners since FileActions renders per row. */}
        <DropdownMenuItem onSelect={onEdit}>
          <Pencil className="size-4" aria-hidden="true" />
          <span>Edit</span>
          <DropdownMenuShortcut>{isMac ? "⌘E" : "Ctrl+E"}</DropdownMenuShortcut>
        </DropdownMenuItem>

        <DropdownMenuItem onSelect={onDuplicate}>
          <Copy className="size-4" aria-hidden="true" />
          <span>Duplicate</span>
          <DropdownMenuShortcut>{isMac ? "⌘D" : "Ctrl+D"}</DropdownMenuShortcut>
        </DropdownMenuItem>

        {/* Decided to leave submenu items and Archive without icons because icons were only specified for top-level actions. */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Share className="size-4" aria-hidden="true" />
            <span>Share</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem onSelect={onCopyLink}>Copy link</DropdownMenuItem>
            <DropdownMenuItem onSelect={onEmail}>Email</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuLabel>View</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={showHiddenFiles}
            onCheckedChange={(checked) => setShowHiddenFiles(Boolean(checked))}
          >
            Show hidden files
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>

        {/* Decided not to place a separator between "View" and "Sort by" as separators were only specified before "View" and before "Archive". */}
        <DropdownMenuGroup>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={sortBy}
            onValueChange={(value) => setSortBy(value as SortBy)}
          >
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date-modified">
              Date modified
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem disabled>Archive</DropdownMenuItem>

        {/* Decided to apply both variant="destructive" and destructive utility classes via cn() to support either design system convention for danger styling. */}
        <DropdownMenuItem
          variant="destructive"
          onSelect={onDelete}
          className={cn("text-destructive focus:bg-destructive/10 focus:text-destructive")}
        >
          <Trash2 className="size-4" aria-hidden="true" />
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
