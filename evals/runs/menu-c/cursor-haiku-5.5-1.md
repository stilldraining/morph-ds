Run note: Cursor Ask mode. Haiku answered with prose first and the file after it, without a code fence; the fence below was added when saving. No follow-up was needed for this test.

I can't write `components/file-actions.tsx` in Ask mode, so here is the complete file. Switch to Agent mode if you want me to save it.
Two things to know first:

* The workspace has no `components/ui` or `lib` folder yet, so the imports won't resolve until the design system is installed. I wrote the Menu and Button usage from the reference in your prompt and haven't checked it against the real source.
* I made three calls the prompt left open: the ⌘E/⌘D shortcuts only fire while focus is inside the row, not while the menu is open; the "Sort by" group follows "View" without an extra separator, as the spec lists; and Copy link and Email have no icons.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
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

type SortKey = "name" | "date" | "size";

export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;

  // Decision: hidden files start off, and the list starts sorted by name.
  const [showHidden, setShowHidden] = useState(false);
  const [sort, setSort] = useState<SortKey>("name");

  // Decision: the shortcuts work while focus is inside this row. While the menu
  // is open, focus is in the menu, so its own keys (such as letter jumps) are left alone.
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Decision: detect Mac with navigator.platform, the simplest check that works here.
    const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform);

    function onKeyDown(event: KeyboardEvent) {
      const row = rowRef.current;
      if (!row || !row.contains(document.activeElement)) return;

      const modKey = isMac ? event.metaKey : event.ctrlKey;
      if (!modKey || event.altKey || event.shiftKey) return;

      const key = event.key.toLowerCase();
      if (key === "e") {
        event.preventDefault();
        onEdit();
      } else if (key === "d") {
        event.preventDefault();
        onDuplicate();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onEdit, onDuplicate]);

  return (
    <div ref={rowRef}>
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
            <MenuCheckboxItem checked={showHidden} onCheckedChange={setShowHidden}>
              Show hidden files
            </MenuCheckboxItem>
          </MenuGroup>
          <MenuRadioGroup value={sort} onValueChange={(value) => setSort(value as SortKey)}>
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
    </div>
  );
}
```
