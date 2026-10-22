```tsx
"use client";

import { useState } from "react";
import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/components/ui/menu";

type SortBy = "name" | "date-modified" | "size";

export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const [showHiddenFiles, setShowHiddenFiles] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("name");

  return (
    <Menu>
      <MenuTrigger>
        <Button
          icon={Ellipsis}
          label="More actions"
          variant="ghost"
        />
      </MenuTrigger>

      <MenuContent>
        <MenuItem
          icon={Pencil}
          shortcut={["mod", "E"]}
          onSelect={props.onEdit}
        >
          Edit
        </MenuItem>
        <MenuItem
          icon={Copy}
          shortcut={["mod", "D"]}
          onSelect={props.onDuplicate}
        >
          Duplicate
        </MenuItem>

        <MenuSub>
          <MenuSubTrigger icon={Share}>Share</MenuSubTrigger>
          <MenuSubContent>
            <MenuItem onSelect={props.onCopyLink}>Copy link</MenuItem>
            <MenuItem onSelect={props.onEmail}>Email</MenuItem>
          </MenuSubContent>
        </MenuSub>

        <MenuSeparator />

        <MenuGroup>
          <MenuLabel>View</MenuLabel>
          <MenuCheckboxItem
            checked={showHiddenFiles}
            onCheckedChange={setShowHiddenFiles}
          >
            Show hidden files
          </MenuCheckboxItem>
        </MenuGroup>

        <MenuRadioGroup
          value={sortBy}
          onValueChange={(value) => setSortBy(value as SortBy)}
        >
          <MenuLabel>Sort by</MenuLabel>
          <MenuRadioItem value="name">Name</MenuRadioItem>
          <MenuRadioItem value="date-modified">Date modified</MenuRadioItem>
          <MenuRadioItem value="size">Size</MenuRadioItem>
        </MenuRadioGroup>

        <MenuSeparator />

        <MenuItem disabled>Archive</MenuItem>
        <MenuItem
          icon={Trash2}
          variant="danger"
          onSelect={props.onDelete}
        >
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
```
