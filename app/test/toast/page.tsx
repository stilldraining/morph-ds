"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";

/** Every kind of toast, a pile of them, and sheets on either side for the stack to keep clear of. */
export default function ToastBench() {
  const [chosen, setChosen] = React.useState("");
  return (
    <>
      <output id="chosen">{chosen}</output>
      <div className="flex flex-wrap gap-related">
        <Button onClick={() => toast("Link copied")}>Plain</Button>
        <Button onClick={() => toast.success("Saved", { description: "Your changes are live." })}>Success</Button>
        <Button onClick={() => toast.warning("Storage almost full")}>Warning</Button>
        <Button onClick={() => toast.error("Couldn't upload", { description: "The file is over 50 MB." })}>Error</Button>
        <Button onClick={() => toast("Moved 3 files to the bin", { action: { label: "Undo", onClick: () => setChosen("Undo") } })}>With action</Button>
        <Button onClick={() => ["One", "Two", "Three", "Four", "Five"].forEach((n) => toast(n))}>Five</Button>
        <Button onClick={() => toast.dismiss()}>Dismiss all</Button>
      </div>
      <Sheet>
        <SheetTrigger>
          <Button>Right sheet</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>A sheet on the right</SheetTitle>
          </SheetHeader>
          <Button onClick={() => toast("From the sheet")}>Toast from the sheet</Button>
        </SheetContent>
      </Sheet>
    </>
  );
}
