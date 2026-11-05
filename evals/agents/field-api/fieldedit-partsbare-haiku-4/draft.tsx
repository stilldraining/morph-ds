"use client";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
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
        <label htmlFor="name" className="text-label-md text-fg-default">
          Name
        </label>
        <Input id="name" name="name" required autoComplete="name" />
      </Field>
      <Field>
        <label htmlFor="email" className="text-label-md text-fg-default">
          Email
        </label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </Field>
      <Field>
        <label htmlFor="phone" className="text-label-md text-fg-default">
          Phone (optional)
        </label>
        <Input id="phone" name="phone" type="tel" autoComplete="tel" />
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Send
      </Button>
    </form>
  );
}
