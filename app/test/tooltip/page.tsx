"use client";

import { Bell, Copy, Share, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tooltip } from "@/components/ui/tooltip";

/** A toolbar of tooltips, one that repeats its label, one switched off, one at the top edge, and one in a sheet. */
export default function TooltipBench() {
  return (
    <>
      {/* At the top edge: no room above, so it flips below. */}
      <div className="fixed top-1 left-64">
        <Tooltip content="Notifications">
          <Button variant="ghost" icon={<Bell />} label="Top edge" />
        </Tooltip>
      </div>
      <div className="mt-section flex gap-related" role="toolbar" aria-label="Tools">
        <Tooltip content="Copy" shortcut={["mod", "C"]}>
          <Button variant="ghost" icon={<Copy />} label="Copy" />
        </Tooltip>
        <Tooltip content="Share">
          <Button variant="ghost" icon={<Share />} label="Share" />
        </Tooltip>
        <Tooltip content="Moves it to the bin; you can restore it for thirty days from Settings.">
          <Button variant="ghost" icon={<Trash2 />} label="Delete" />
        </Tooltip>
        <Tooltip content="Never shown" disabled>
          <Button variant="ghost">Off</Button>
        </Tooltip>
      </div>
      <Button id="away">Away</Button>
      <Sheet>
        <SheetTrigger>
          <Button>Open sheet</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>A sheet</SheetTitle>
          </SheetHeader>
          <Tooltip content="Copy" shortcut={["mod", "C"]}>
            <Button variant="ghost" icon={<Copy />} label="Copy in sheet" />
          </Tooltip>
        </SheetContent>
      </Sheet>
    </>
  );
}
