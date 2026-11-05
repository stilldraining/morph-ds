"use client";

import { Button } from "@/components/ui/button";

const field = "h-control-md rounded-control border border-line-strong bg-surface-2 px-3 text-body-sm text-fg-default";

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
        <Input required autoComplete="name" />
        <FieldError>Enter your name.</FieldError>
      </Field>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" required autoComplete="email" />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
      </Field>
      <Field name="phone">
        <FieldLabel optional>Phone</FieldLabel>
        <Input type="tel" autoComplete="tel" />
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Send
      </Button>
    </form>
  );
}
