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
      <TextField
        id="name"
        name="name"
        label="Name"
        aria-label="Name"
        required
        autoComplete="name"
      />
      <TextField
        id="email"
        name="email"
        type="email"
        label="Email"
        aria-label="Email"
        required
        autoComplete="email"
      />
      <TextField
        id="phone"
        name="phone"
        type="tel"
        label="Phone"
        aria-label="Phone (optional)"
        optional
        autoComplete="tel"
      />
      <Button type="submit" variant="primary" className="self-start">
        Send
      </Button>
    </form>
  );
}
