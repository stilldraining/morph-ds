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
        label="Name"
        name="name"
        required
        autoComplete="name"
        errors={{ valueMissing: "Enter your name." }}
      />
      <TextField
        id="email"
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
        errors={{
          valueMissing: "Enter your email address.",
          typeMismatch: "Enter an email address like name@example.com.",
        }}
      />
      <TextField id="phone" label="Phone" name="phone" type="tel" optional autoComplete="tel" />
      <Button type="submit" variant="primary" className="self-start">
        Send
      </Button>
    </form>
  );
}
