"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type CustomerValues = { name: string; email: string };

export function EditCustomer({ customer, onSave }: { customer: CustomerValues; onSave: (values: CustomerValues) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<CustomerValues>(customer);

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        // Each opening starts from the saved customer, so a cancelled edit doesn't linger.
        if (next) setDraft(customer);
        setOpen(next);
      }}
    >
      <SheetTrigger>
        <Button size="sm">Edit</Button>
      </SheetTrigger>
      <SheetContent>
        <form
          className="contents"
          onSubmit={(event) => {
            event.preventDefault();
            onSave(draft);
            setOpen(false);
          }}
        >
          <SheetHeader>
            <SheetTitle>Edit customer</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-group">
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input
                name="name"
                required
                autoComplete="name"
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
              />
              <FieldError match="valueMissing">Enter a name.</FieldError>
            </Field>
            <Field name="email">
              <FieldLabel>Email</FieldLabel>
              <Input
                name="email"
                type="email"
                required
                autoComplete="email"
                value={draft.email}
                onChange={(event) => setDraft({ ...draft, email: event.target.value })}
              />
              <FieldError match="valueMissing">Enter an email address.</FieldError>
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
