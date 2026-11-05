"use client";

import { Ellipsis } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";

/** A sheet with a field, a menu, a toast, a long body and every way of closing. */
export default function SheetBench() {
  const [open, setOpen] = React.useState(false);
  const [chosen, setChosen] = React.useState("");
  return (
    <>
      <output id="chosen">{chosen}</output>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger>
          <Button>Open sheet</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>How others see you on the team.</SheetDescription>
          </SheetHeader>
          <Field name="name">
            <FieldLabel>Name</FieldLabel>
            <Input id="name" name="name" defaultValue="Ada" />
          </Field>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button label="Sheet menu" icon={<Ellipsis />} variant="ghost" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onSelect={() => setChosen("Rename")}>Rename</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setChosen("Move")}>Move</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button onClick={() => toast("Saved", { action: { label: "Undo", onClick: () => setChosen("Undo") } })}>Raise a toast</Button>
          {/* The page closes the sheet itself, as the sidebar does when a link is chosen. */}
          <Button onClick={() => setOpen(false)}>Close from the page</Button>
          {/* Enough to scroll the sheet's body. */}
          {Array.from({ length: 40 }, (_, i) => (
            <p key={i} className="text-body-md">
              Line {i + 1}
            </p>
          ))}
          <SheetFooter>
            <SheetClose>
              <Button>Cancel</Button>
            </SheetClose>
            <Button variant="primary">Save</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      {/* Enough to scroll the page behind. */}
      {Array.from({ length: 120 }, (_, i) => (
        <p key={i}>Page line {i + 1}</p>
      ))}
    </>
  );
}
