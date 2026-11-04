"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button is busy, so guard here too.
        if (pending) return;
        setPending(true);
        setError(null);
        try {
          await onSubscribe(email.trim());
          setEmail("");
        } catch {
          setError("Couldn't subscribe. Try again.");
        } finally {
          setPending(false);
        }
      }}
      className="flex flex-col gap-group"
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={id} className="text-label-md text-fg-secondary">
          Email
        </label>
        <div className="flex gap-related">
          <input
            id={id}
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            aria-invalid={error ? true : undefined}
            className="h-control-md w-full min-w-0 rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring"
          />
          <Button type="submit" variant="primary" loading={pending}>
            Subscribe
          </Button>
        </div>
      </div>
      {error && (
        <p role="alert" className="text-body-sm text-fg-danger">
          {error}
        </p>
      )}
    </form>
  );
}
