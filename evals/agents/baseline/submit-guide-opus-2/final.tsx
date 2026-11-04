"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);
  // The busy button ignores clicks, but Enter in the field still submits; this stops a second request.
  const pending = useRef(false);
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (pending.current) return;
        const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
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
      <div className="flex items-center gap-related">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong aria-invalid:border-line-danger"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
          We couldn't subscribe you. Please try again.
        </p>
      )}
    </form>
  );
}
