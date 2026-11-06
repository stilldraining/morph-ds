"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ProfileForm(props: { name: string; onSave: (name: string) => Promise<void> }) {
  const [name, setName] = useState(props.name);
  const [saving, setSaving] = useState(false);
  return (
    <form
      className="flex items-end gap-related"
      onSubmit={async (event) => {
        event.preventDefault();
        await props.onSave(name);
      }}
    >
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input name="name" value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </form>
  );
}
