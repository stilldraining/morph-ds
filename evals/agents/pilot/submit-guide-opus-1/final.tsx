"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);
  // Enter in the field still submits while the button is busy, so guard here too.
  const pending = useRef(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (pending.current) return;
        pending.current = true;
        setSubscribing(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          setFailed(true);
        } finally {
          pending.current = false;
          setSubscribing(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={`${id}-email`} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex flex-wrap items-center gap-related">
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? `${id}-error` : undefined}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong aria-invalid:border-line-danger"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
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
