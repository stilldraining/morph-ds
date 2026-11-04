"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button is busy.
        if (pending) return;
        setPending(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          setFailed(true);
        } finally {
          setPending(false);
        }
      }}
      className="flex flex-col gap-group max-w-form"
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
          className="h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:bg-lift-hover focus-ring aria-invalid:border-line-danger"
        />
        {failed && (
          <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
            Couldn&apos;t subscribe. Try again.
          </p>
        )}
      </div>
      <div className="flex justify-end">
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
