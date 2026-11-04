"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. While onSubscribe is pending the button is busy
 * and further submits are ignored; if it rejects, the button works again and an error shows.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  // State updates are async, so a quick double submit could slip past `pending`.
  const inFlight = React.useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setFailed(false);
    try {
      await onSubscribe(email);
    } catch {
      setFailed(true);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-form flex-col gap-related">
      <label htmlFor={`${id}-email`} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          readOnly={pending}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? `${id}-error` : undefined}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state hover:border-line-strong focus-ring aria-invalid:border-line-danger"
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
          Couldn't subscribe. Please try again.
        </p>
      )}
    </form>
  );
}
