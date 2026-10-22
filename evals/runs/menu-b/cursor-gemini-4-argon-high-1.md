```tsx
"use client";

import { useState } from "react";
import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Menu } from "@/components/ui/menu";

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
  // Use string state for sort values ("name", "date", "size") to match Menu's radio value signature.
  const [sortBy, setSortBy] = useState("name");

  return (
    <Menu
      trigger={<Button variant="ghost" icon={Ellipsis} label="More actions" />}
      items={[
        {
          label: "Edit",
          icon: Pencil,
          shortcut: ["mod", "E"],
          onSelect: onEdit,
        },
        {
          label: "Duplicate",
          icon: Copy,
          shortcut: ["mod", "D"],
          onSelect: onDuplicate,
        },
        {
          type: "submenu",
          label: "Share",
          icon: Share,
          items: [
            { label: "Copy link", onSelect: onCopyLink },
            { label: "Email", onSelect: onEmail },
          ],
        },
        { type: "separator" },
        { type: "label", label: "View" },
        {
          type: "checkbox",
          label: "Show hidden files",
          checked: showHidden,
          onCheckedChange: setShowHidden,
        },
        { type: "label", label: "Sort by" },
        {
          type: "radio",
          value: sortBy,
          onValueChange: setSortBy,
          options: [
            { value: "name", label: "Name" },
            { value: "date", label: "Date modified" },
            { value: "size", label: "Size" },
          ],
        },
        { type: "separator" },
        { label: "Archive", disabled: true },
        {
          label: "Delete",
          icon: Trash2,
          variant: "danger",
          onSelect: onDelete,
        },
      ]}
    />
  );
}
```
