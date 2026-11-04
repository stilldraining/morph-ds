"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. The button shows its busy state while
 * onSubscribe is pending and is usable again once it settles, whether it resolved or
 * rejected. A failure is the caller's to report: this form only keeps the value and
 * stays ready to retry.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  // A ref, not state, so a second Enter before the re-render is still ignored.
  const inFlight = React.useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    try {
      await onSubscribe(email);
    } catch {
      // Swallowed here so it isn't an unhandled rejection; the button is ready to retry.
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex flex-col gap-related sm:flex-row">
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={cn(
            "focus-ring h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-lift px-3",
            "text-body-md text-fg-default placeholder:text-fg-tertiary transition-state",
          )}
        />
        <Button type="submit" variant="primary" loading={pending} fullWidth className="sm:w-auto">
          Subscribe
        </Button>
      </div>
    </form>
  );
}
