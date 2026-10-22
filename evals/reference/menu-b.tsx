"use client";

import { useState } from "react";
import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Menu } from "@/components/ui/menu";

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [hidden, setHidden] = useState(false);
  const [sort, setSort] = useState("name");

  return (
    <Menu
      trigger={<Button variant="ghost" icon={Ellipsis} label="More actions" />}
      items={[
        { label: "Edit", icon: Pencil, shortcut: ["mod", "E"], onSelect: props.onEdit },
        { label: "Duplicate", icon: Copy, shortcut: ["mod", "D"], onSelect: props.onDuplicate },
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
        { type: "checkbox", label: "Show hidden files", checked: hidden, onCheckedChange: setHidden },
        { type: "label", label: "Sort by" },
        {
          type: "radio",
          value: sort,
          onValueChange: setSort,
          options: [
            { value: "name", label: "Name" },
            { value: "date", label: "Date modified" },
            { value: "size", label: "Size" },
          ],
        },
        { type: "separator" },
        { label: "Archive", disabled: true },
        { label: "Delete", icon: Trash2, variant: "danger", onSelect: props.onDelete },
      ]}
    />
  );
}
