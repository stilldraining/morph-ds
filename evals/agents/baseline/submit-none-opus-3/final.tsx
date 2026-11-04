"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

/*
 * A plain input until the system has a text field: a control-md height so it lines up
 * with the button beside it, the secondary button's lift and line, and the shared focus ring.
 */
const inputClasses = cn(
  "h-control-md w-full min-w-0 rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default",
  "placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong",
  "aria-invalid:border-line-danger",
);

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  // Guards a second submit landing before the pending state has rendered.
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

  const errorId = `${id}-error`;

  return (
    <form onSubmit={handleSubmit} className="flex max-w-form flex-col gap-related">
      <label htmlFor={`${id}-email`} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex items-start gap-related">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          readOnly={pending}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className={inputClasses}
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
          Couldn't subscribe. Try again.
        </p>
      )}
    </form>
  );
}
