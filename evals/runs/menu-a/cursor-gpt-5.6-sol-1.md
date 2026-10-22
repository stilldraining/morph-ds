```tsx
"use client";

import { useState } from "react";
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

export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const [showHiddenFiles, setShowHiddenFiles] = useState(false);
  const [sortBy, setSortBy] = useState("name");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        {/* A small button is used because this control appears within a file row. */}
        <Button
          icon={Ellipsis}
          label="More actions"
          variant="ghost"
          size="sm"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuItem
          icon={Pencil}
          shortcut={["mod", "E"]}
          onSelect={props.onEdit}
        >
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          icon={Copy}
          shortcut={["mod", "D"]}
          onSelect={props.onDuplicate}
        >
          Duplicate
        </DropdownMenuItem>

        <DropdownMenuSub>
          <DropdownMenuSubTrigger icon={Share}>Share</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem onSelect={props.onCopyLink}>
              Copy link
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={props.onEmail}>
              Email
            </DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuLabel>View</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={showHiddenFiles}
            onCheckedChange={setShowHiddenFiles}
          >
            Show hidden files
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>

        <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="date-modified">
            Date modified
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem disabled>Archive</DropdownMenuItem>
        <DropdownMenuItem
          variant="danger"
          icon={Trash2}
          onSelect={props.onDelete}
        >
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
