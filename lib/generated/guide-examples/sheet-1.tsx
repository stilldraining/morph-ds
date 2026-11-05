// Generated from components/ui/sheet.docs.ts by npm run guides:build: example 1, "Editing a record in a sheet: a form, saved from the footer". Don't edit.
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function EditContact({ contact, onSave }: { contact: { name: string; phone: string }; onSave: (data: FormData) => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <Button size="sm">Edit</Button>
      </SheetTrigger>
      <SheetContent size="sm">
        <form
          className="contents"
          onSubmit={async (event) => {
            event.preventDefault();
            setSaving(true);
            try {
              await onSave(new FormData(event.currentTarget));
              setOpen(false);
            } finally {
              setSaving(false);
            }
          }}
        >
          <SheetHeader>
            <SheetTitle>Edit contact</SheetTitle>
            <SheetDescription>Changes show for everyone on the account.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-group">
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input name="name" defaultValue={contact.name} required autoComplete="name" />
              <FieldError match="valueMissing">Enter a name.</FieldError>
            </Field>
            <Field name="phone">
              <FieldLabel optional>Phone</FieldLabel>
              <Input name="phone" type="tel" defaultValue={contact.phone} autoComplete="tel" />
            </Field>
          </div>
          <SheetFooter>
            <SheetClose>
              <Button>Cancel</Button>
            </SheetClose>
            <Button type="submit" variant="primary" loading={saving}>
              Save
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
