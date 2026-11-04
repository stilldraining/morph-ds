"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. The button shows busy while onSubscribe is pending,
 * and is ready again when it settles, so a failed attempt can be retried.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  // Enter in the field submits even while the button is busy, so the form guards itself too.
  const inFlight = React.useRef(false);

  return (
    <form
      className="flex flex-col gap-related"
      onSubmit={async (event) => {
        event.preventDefault();
        if (inFlight.current) return;
        inFlight.current = true;
        setPending(true);
        try {
          await onSubscribe(email);
        } catch {
          // The email stays in the field so the attempt can be repeated.
        } finally {
          inFlight.current = false;
          setPending(false);
        }
      }}
    >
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
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={cn(
            "h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring",
          )}
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
