Run note: Cursor Ask mode. Haiku's first reply summarised the brief and offered to switch modes; this is its reply to the follow-up "Reply in this chat with the complete file `components/file-actions.tsx` in one tsx code block. Don't create any files; the code in your reply is the answer." The fence was added when saving.

```tsx
"use client";

import { useState, type KeyboardEvent } from "react";
import { Copy, Ellipsis, Pencil, Share, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Menu } from "@/components/ui/menu";

type SortKey = "name" | "date" | "size";

export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;

  // Decision: hidden files start off, and sorting starts by name.
  const [showHidden, setShowHidden] = useState(false);
  const [sort, setSort] = useState<SortKey>("name");

  // Decision: the shortcuts are bound on the row wrapper, so they only fire
  // when focus is inside this row. ⌘ on a Mac, Ctrl elsewhere.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
    const mod = isMac
      ? event.metaKey && !event.ctrlKey
      : event.ctrlKey && !event.metaKey;
    if (!mod || event.altKey || event.shiftKey) return;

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
      <Menu
        trigger={<Button variant="ghost" icon={Ellipsis} label="More actions" />}
        items={[
          { label: "Edit", icon: Pencil, shortcut: ["mod", "E"], onSelect: onEdit },
          { label: "Duplicate", icon: Copy, shortcut: ["mod", "D"], onSelect: onDuplicate },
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
            value: sort,
            onValueChange: (value: string) => setSort(value as SortKey),
            options: [
              { value: "name", label: "Name" },
              { value: "date", label: "Date modified" },
              { value: "size", label: "Size" },
            ],
          },
          { type: "separator" },
          { label: "Archive", disabled: true },
          { label: "Delete", icon: Trash2, variant: "danger", onSelect: onDelete },
        ]}
      />
    </div>
  );
}
```
