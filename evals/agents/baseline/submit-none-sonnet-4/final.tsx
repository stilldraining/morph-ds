"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/** A form with an email field and a Subscribe button. The button is busy while `onSubscribe` is pending and usable again if it rejects. */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter in the field submits without going through the button, so guard here too.
    if (pending) return;
    setPending(true);
    try {
      await onSubscribe(email);
    } catch {
      // A failed attempt just frees the button to try again.
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-form flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <input
        id={id}
        type="email"
        name="email"
        autoComplete="email"
        required
        readOnly={pending}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:bg-lift-hover focus-ring focus-visible:border-line-focus"
      />
      <Button type="submit" variant="primary" loading={pending}>
        Subscribe
      </Button>
    </form>
  );
}
