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

export function FileActions({
  onEdit,
  onDuplicate,
  onCopyLink,
  onEmail,
  onDelete,
}: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const [showHidden, setShowHidden] = useState(false);
  // Keep sort state as a string ("name" | "date" | "size") to match MenuRadioGroup's value callback.
  const [sortBy, setSortBy] = useState("name");

  return (
    <Menu>
      <MenuTrigger>
        <Button variant="ghost" icon={Ellipsis} label="More actions" />
      </MenuTrigger>
      <MenuContent>
        <MenuItem icon={Pencil} shortcut={["mod", "E"]} onSelect={onEdit}>
          Edit
        </MenuItem>
        <MenuItem icon={Copy} shortcut={["mod", "D"]} onSelect={onDuplicate}>
          Duplicate
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger icon={Share}>Share</MenuSubTrigger>
          <MenuSubContent>
            <MenuItem onSelect={onCopyLink}>Copy link</MenuItem>
            <MenuItem onSelect={onEmail}>Email</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>View</MenuLabel>
          <MenuCheckboxItem
            checked={showHidden}
            onCheckedChange={setShowHidden}
          >
            Show hidden files
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuRadioGroup value={sortBy} onValueChange={setSortBy}>
          <MenuLabel>Sort by</MenuLabel>
          <MenuRadioItem value="name">Name</MenuRadioItem>
          <MenuRadioItem value="date">Date modified</MenuRadioItem>
          <MenuRadioItem value="size">Size</MenuRadioItem>
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuItem disabled>Archive</MenuItem>
        <MenuItem variant="danger" icon={Trash2} onSelect={onDelete}>
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
```
