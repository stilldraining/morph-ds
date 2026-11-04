"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email signup. Submitting calls onSubscribe with the address; the button is busy
 * until that promise settles, then ready again, so a failed attempt can be retried.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter in the field submits too, so ignore a second submit while one is in flight.
    if (pending) return;
    setPending(true);
    try {
      await onSubscribe(email.trim());
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-form flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex gap-related">
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="focus-ring transition-state h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-0 px-3 text-body-md text-fg-default placeholder:text-fg-tertiary"
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
