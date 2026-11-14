"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function EditCustomer(props: {
  customer: { name: string; email: string };
  onSave: (values: { name: string; email: string }) => void;
}) {
  const { customer, onSave } = props;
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
            onSave({
              name: String(data.get("name") ?? "").trim(),
              email: String(data.get("email") ?? "").trim(),
            });
            setOpen(false);
          }}
        >
          <SheetHeader>
            <SheetTitle>Edit customer</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-group">
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input name="name" defaultValue={customer.name} required autoComplete="name" />
              <FieldError match="valueMissing">Enter the customer's name.</FieldError>
            </Field>
            <Field name="email">
              <FieldLabel>Email</FieldLabel>
              <Input name="email" type="email" defaultValue={customer.email} required autoComplete="email" />
              <FieldError match="valueMissing">Enter the customer's email address.</FieldError>
              <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
            </Field>
          </div>
          <SheetFooter>
            <SheetClose>
              <Button>Cancel</Button>
            </SheetClose>
            <Button type="submit" variant="primary">
              Save
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
