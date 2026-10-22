```tsx
"use client";

import { useState } from "react";
import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Menu } from "@/components/ui/menu";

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
    <Menu
      trigger={
        <Button
          icon={Ellipsis}
          label="More actions"
          variant="ghost"
        />
      }
      items={[
        {
          label: "Edit",
          icon: Pencil,
          shortcut: ["mod", "E"],
          onSelect: props.onEdit,
        },
        {
          label: "Duplicate",
          icon: Copy,
          shortcut: ["mod", "D"],
          onSelect: props.onDuplicate,
        },
        {
          type: "submenu",
          label: "Share",
          icon: Share,
          items: [
            { label: "Copy link", onSelect: props.onCopyLink },
            { label: "Email", onSelect: props.onEmail },
          ],
        },
        { type: "separator" },
        { type: "label", label: "View" },
        {
          type: "checkbox",
          label: "Show hidden files",
          checked: showHiddenFiles,
          onCheckedChange: setShowHiddenFiles,
        },
        { type: "label", label: "Sort by" },
        {
          type: "radio",
          value: sortBy,
          onValueChange: setSortBy,
          options: [
            { value: "name", label: "Name" },
            { value: "date-modified", label: "Date modified" },
            { value: "size", label: "Size" },
          ],
        },
        { type: "separator" },
        { label: "Archive", disabled: true },
        {
          label: "Delete",
          icon: Trash2,
          variant: "danger",
          onSelect: props.onDelete,
        },
      ]}
    />
  );
}
```
