"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);
  const inputId = useId();
  const errorId = useId();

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
        <label htmlFor={inputId} className="text-label-md text-fg-default">
          Email
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className="h-control-md rounded-control border border-line-default bg-surface-1 px-4 text-body-md text-fg-default focus-ring"
        />
        {failed && (
          <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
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
