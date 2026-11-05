"use client";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export function ContactForm(props: { onSend: (data: FormData) => void }) {
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
        props.onSend(new FormData(event.currentTarget));
      }}
    >
      <TextField id="name" name="name" label="Name" required autoComplete="name" aria-label="Name" />
      <TextField id="email" name="email" type="email" label="Email" required autoComplete="email" aria-label="Email" />
      <TextField
        id="phone"
        name="phone"
        type="tel"
        label="Phone"
        optional
        autoComplete="tel"
        aria-label="Phone (optional)"
      />
      <Button type="submit" variant="primary" className="self-start">
        Send
      </Button>
    </form>
  );
}
