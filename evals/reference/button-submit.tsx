"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const [subscribing, setSubscribing] = useState(false);
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        const email = String(new FormData(event.currentTarget).get("email") ?? "");
        setSubscribing(true);
        try {
          await props.onSubscribe(email);
        } finally {
          setSubscribing(false);
        }
      }}
      className="flex max-w-form flex-col gap-group"
    >
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input name="email" type="email" required autoComplete="email" />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
      </Field>
      <Button type="submit" variant="primary" loading={subscribing} className="self-start">
        Subscribe
      </Button>
    </form>
  );
}
