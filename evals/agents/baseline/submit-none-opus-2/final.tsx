"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. While onSubscribe is pending the button is busy
 * and further submits are ignored; if it rejects, the form can be sent again.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  // Enter in the field submits even while the button is busy, so guard on a ref too.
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
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-describedby={failed ? `${id}-error` : undefined}
          className={cn(
            "h-control-md min-w-0 flex-1 rounded-control border bg-lift px-3 text-body-md text-fg-default",
            "placeholder:text-fg-tertiary transition-state focus-ring",
            "border-line-default hover:border-line-strong",
          )}
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
          Couldn't subscribe. Try again.
        </p>
      )}
    </form>
  );
}
