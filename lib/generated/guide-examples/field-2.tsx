// Generated from components/ui/field.docs.ts by npm run guides:build: example 2, "A check of your own, and an error the server returns". Don't edit.
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function UsernameForm({ save }: { save: (username: string) => Promise<"saved" | "taken"> }) {
  const [taken, setTaken] = useState(false);
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={async (event) => {
        event.preventDefault();
        const username = String(new FormData(event.currentTarget).get("username"));
        setTaken((await save(username)) === "taken");
      }}
    >
      <Field name="username" invalid={taken} validate={(value) => (value.includes(" ") ? "Use no spaces." : null)}>
        <FieldLabel>Username</FieldLabel>
        <Input name="username" required onChange={() => setTaken(false)} />
        <FieldError match="valueMissing">Choose a username.</FieldError>
        <FieldError match="customError">Use no spaces.</FieldError>
        <FieldError>That username is taken. Try another.</FieldError>
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Save
      </Button>
    </form>
  );
}
