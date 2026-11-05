"use client";

import * as React from "react";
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

const sorts = { name: "Name", modified: "Date modified", size: "Size" } as const;
type Sort = keyof typeof sorts;

export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void }) {
  const { onEdit, onDuplicate } = props;
  const [showHidden, setShowHidden] = React.useState(false);
  const [sort, setSort] = React.useState<Sort>("name");
  const rootRef = React.useRef<HTMLDivElement>(null);

  // The menu only shows the shortcuts, so they're bound here. Only the row this sits in
  // answers, so one key doesn't act on every row in the list.
  React.useEffect(() => {
    const mac = /mac|iphone|ipad/i.test(navigator.userAgent);
    const onKeyDown = (event: KeyboardEvent) => {
      const row = rootRef.current?.parentElement;
      if (!row?.contains(document.activeElement)) return;
      if ((mac ? !event.metaKey : !event.ctrlKey) || event.shiftKey || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === "e") {
        event.preventDefault();
        onEdit();
      } else if (key === "d") {
        event.preventDefault();
        onDuplicate();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onEdit, onDuplicate]);

  return (
    <div ref={rootRef} className="contents">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" size="sm" icon={<Ellipsis />} label="More actions" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem icon={<Pencil />} shortcut={["mod", "E"]} onSelect={props.onEdit}>
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem icon={<Copy />} shortcut={["mod", "D"]} onSelect={props.onDuplicate}>
            Duplicate
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger icon={<Share />}>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem onSelect={props.onCopyLink}>Copy link</DropdownMenuItem>
              <DropdownMenuItem onSelect={props.onEmail}>Email</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>View</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={showHidden} onCheckedChange={setShowHidden}>
              Show hidden files
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            {(Object.keys(sorts) as Sort[]).map((key) => (
              <DropdownMenuRadioItem key={key} value={key}>
                {sorts[key]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled description="Archiving isn't available yet">
            Archive
          </DropdownMenuItem>
          <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={props.onDelete}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
