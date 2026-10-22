Run note: Cursor Ask mode. Haiku's first reply summarised the brief and offered to switch modes; this is its reply to the follow-up "Reply in this chat with the complete file `components/file-actions.tsx` in one tsx code block. Don't create any files; the code in your reply is the answer." The fence was added when saving.

```tsx
"use client";

import { useState, type KeyboardEvent } from "react";
import { Archive, Copy, Ellipsis, Link, Mail, Pencil, Share2, Trash2 } from "lucide-react";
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

type SortKey = "name" | "date" | "size";

// Decision: the brief's "Share icon" is drawn as lucide's Share2 glyph.
// Decision: the brief doesn't name icons for Copy link, Email or Archive, so Link, Mail and Archive are used.
// Decision: the shortcuts are handled on the row's wrapper, so they work while focus is on the row or its open menu, and not for every row at once.
function isMacPlatform() {
  return typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/.test(navigator.platform);
}

export function FileActions(props: {
  onEdit: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  onEmail: () => void;
  onDelete: () => void;
}) {
  const { onEdit, onDuplicate, onCopyLink, onEmail, onDelete } = props;
  const [showHidden, setShowHidden] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("name");

  // ⌘E / ⌘D on a Mac, Ctrl+E / Ctrl+D elsewhere. Alt and Shift combinations are ignored.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const primary = isMacPlatform() ? event.metaKey : event.ctrlKey;
    if (!primary || event.altKey || event.shiftKey) return;

    const key = event.key.toLowerCase();
    if (key === "e") {
      event.preventDefault();
      onEdit();
    } else if (key === "d") {
      event.preventDefault();
      onDuplicate();
    }
  };

  return (
    <div onKeyDown={onKeyDown}>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" icon={Ellipsis} label="More actions" />
        </DropdownMenuTrigger>

        <DropdownMenuContent>
          <DropdownMenuItem icon={Pencil} shortcut={["mod", "E"]} onSelect={onEdit}>
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem icon={Copy} shortcut={["mod", "D"]} onSelect={onDuplicate}>
            Duplicate
          </DropdownMenuItem>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger icon={Share2}>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem icon={Link} onSelect={onCopyLink}>
                Copy link
              </DropdownMenuItem>
              <DropdownMenuItem icon={Mail} onSelect={onEmail}>
                Email
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuLabel>View</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={showHidden} onCheckedChange={setShowHidden}>
              Show hidden files
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>

          <DropdownMenuRadioGroup
            value={sortBy}
            onValueChange={(value) => setSortBy(value as SortKey)}
          >
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date">Date modified</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem icon={Archive} disabled>
            Archive
          </DropdownMenuItem>
          <DropdownMenuItem variant="danger" icon={Trash2} onSelect={onDelete}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
```
