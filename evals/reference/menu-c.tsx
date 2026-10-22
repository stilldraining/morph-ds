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

type Sort = "name" | "date" | "size";

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const [hidden, setHidden] = useState(false);
  const [sort, setSort] = useState<Sort>("name");

  return (
    <Menu>
      <MenuTrigger>
        <Button variant="ghost" icon={Ellipsis} label="More actions" />
      </MenuTrigger>
      <MenuContent>
        <MenuItem icon={Pencil} shortcut={["mod", "E"]} onSelect={props.onEdit}>
          Edit
        </MenuItem>
        <MenuItem icon={Copy} shortcut={["mod", "D"]} onSelect={props.onDuplicate}>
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
          <MenuCheckboxItem checked={hidden} onCheckedChange={setHidden}>
            Show hidden files
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuRadioGroup value={sort} onValueChange={setSort}>
          <MenuLabel>Sort by</MenuLabel>
          <MenuRadioItem value="name">Name</MenuRadioItem>
          <MenuRadioItem value="date">Date modified</MenuRadioItem>
          <MenuRadioItem value="size">Size</MenuRadioItem>
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuItem disabled>Archive</MenuItem>
        <MenuItem variant="danger" icon={Trash2} onSelect={props.onDelete}>
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
