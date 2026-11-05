"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ContactForm(props: { onSend: (data: FormData) => void }) {
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
        props.onSend(new FormData(event.currentTarget));
      }}
    >
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input name="name" required autoComplete="name" aria-label="Name" />
      </Field>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input name="email" type="email" required autoComplete="email" aria-label="Email" />
      </Field>
      <Field>
        <FieldLabel optional>Phone</FieldLabel>
        <Input name="phone" type="tel" autoComplete="tel" aria-label="Phone (optional)" />
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Send
      </Button>
    </form>
  );
}
