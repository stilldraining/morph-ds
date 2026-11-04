"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email signup. Submitting calls onSubscribe with the address and keeps the button busy
 * until the promise settles. If it rejects, the button can be pressed again and the address
 * stays in the field; the caller shows its own error message.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const inputId = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter in the field still submits while the button is busy, so guard here as well.
    if (pending) return;
    setPending(true);
    try {
      await onSubscribe(email.trim());
    } catch {
      // Failed: the address stays in the field, and the button is usable again.
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-related">
      <label htmlFor={inputId} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex gap-related">
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="h-control-md w-full min-w-0 rounded-control border border-line-default bg-surface-2 px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring"
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
