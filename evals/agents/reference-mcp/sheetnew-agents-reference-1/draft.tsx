"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function EditCustomer(props: { customer: { name: string; email: string }; onSave: (values: { name: string; email: string }) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <Button size="sm">Edit</Button>
      </SheetTrigger>
      <SheetContent size="sm">
        <form
          className="contents"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            props.onSave({ name: String(data.get("name")), email: String(data.get("email")) });
            setOpen(false);
          }}
        >
          <SheetHeader>
            <SheetTitle>Edit customer</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-group">
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input name="name" defaultValue={props.customer.name} required />
            </Field>
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input name="email" type="email" defaultValue={props.customer.email} required />
            </Field>
          </div>
          <SheetFooter>
            <SheetClose>
              <Button>Cancel</Button>
            </SheetClose>
            <Button variant="primary" type="submit">
              Save
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
