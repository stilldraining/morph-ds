"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (subscribing) return;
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
      className="flex max-w-form flex-col gap-group"
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={id} className="text-label-md text-fg-default">
          Email
        </label>
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? `${id}-error` : undefined}
          className="h-control-md w-full rounded-control border border-line-default bg-surface-1 px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:border-line-strong focus-ring aria-invalid:border-line-danger"
        />
        {failed && (
          <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
            Couldn't subscribe. Try again.
          </p>
        )}
      </div>
      <div className="flex justify-end">
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
