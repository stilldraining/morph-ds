"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);
  // The busy button ignores clicks, but Enter in the field still submits; this stops a second request.
  const pending = useRef(false);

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
          aria-describedby={failed ? `${id}-error` : undefined}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:border-line-strong focus-ring aria-invalid:border-line-danger"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
          We couldn’t subscribe you. Try again.
        </p>
      )}
    </form>
  );
}
