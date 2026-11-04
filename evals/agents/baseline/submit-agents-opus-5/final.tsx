"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);
  const errorId = `${id}-error`;

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (subscribing) return;
        const email = String(new FormData(event.currentTarget).get("email") ?? "");
        setSubscribing(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          setFailed(true);
        } finally {
          setSubscribing(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex items-center gap-related">
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:border-line-strong focus-ring"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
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
