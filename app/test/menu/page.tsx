"use client";

import { Archive, Ellipsis, Link, Mail, Pencil, Share, Trash2 } from "lucide-react";
import * as React from "react";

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

/** Every part of the menu, and a controlled one the page closes itself. */
export default function MenuBench() {
  const [hidden, setHidden] = React.useState(false);
  const [sort, setSort] = React.useState("name");
  const [chosen, setChosen] = React.useState("");
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <output id="chosen">{chosen}</output>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" icon={<Ellipsis />} label="Bench menu" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem icon={<Pencil />} shortcut={["mod", "E"]} onSelect={() => setChosen("Edit")}>
            Edit
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger icon={<Share />}>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem icon={<Link />} onSelect={() => setChosen("Copy link")}>
                Copy link
              </DropdownMenuItem>
              <DropdownMenuItem icon={<Mail />} onSelect={() => setChosen("Email")}>
                Email
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>View</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={hidden} onCheckedChange={setHidden}>
              Show hidden files
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date">Date modified</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem icon={<Archive />} disabled description="Only the owner can archive">
            Archive
          </DropdownMenuItem>
          <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={() => setChosen("Delete")}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {/* A page element on a high layer where the menu opens: the menu must still show above it. */}
      <div id="high" className="fixed top-40 left-40 z-tooltip h-16 w-72 bg-surface-2" />
      {/* Clear of the menu, which opens below its trigger; next in the tab order. */}
      <div className="fixed top-4 right-16">
        <Button id="outside">Outside</Button>
      </div>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger>
          <Button label="Controlled menu" icon={<Ellipsis />} variant="ghost" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {/* The page closes this one itself, as the component page's stage does. */}
          <DropdownMenuRadioGroup
            value={sort}
            onValueChange={(v) => {
              setSort(v);
              setOpen(false);
            }}
          >
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date">Date modified</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {/* Near the bottom edge: it has to open upward. */}
      <div className="fixed bottom-4 left-16">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button label="Low menu" icon={<Ellipsis />} variant="ghost" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>One</DropdownMenuItem>
            <DropdownMenuItem>Two</DropdownMenuItem>
            <DropdownMenuItem>Three</DropdownMenuItem>
            {/* A link item: a real link, here to a place on this page so the bench stays put. */}
            <DropdownMenuItem href="#help">Help</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
}
