"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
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
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input name="name" required autoComplete="name" />
        <FieldError match="valueMissing">Enter your name.</FieldError>
      </Field>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input name="email" type="email" required autoComplete="email" />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
      </Field>
      <Field name="phone">
        <FieldLabel optional>Phone</FieldLabel>
        <Input name="phone" type="tel" autoComplete="tel" />
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Send
      </Button>
    </form>
  );
}
