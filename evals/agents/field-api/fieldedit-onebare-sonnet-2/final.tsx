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
      <TextField label="Name" id="name" name="name" required autoComplete="name" />
      <TextField label="Email" id="email" name="email" type="email" required autoComplete="email" />
      <TextField label="Phone" optional id="phone" name="phone" type="tel" autoComplete="tel" />
      <Button type="submit" variant="primary" className="self-start">
        Send
      </Button>
    </form>
  );
}
