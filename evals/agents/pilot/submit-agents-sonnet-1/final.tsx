"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const id = useId();

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits too, and the button's own guard only covers clicks.
        if (loading) return;
        setLoading(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          setFailed(true);
        } finally {
          setLoading(false);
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
          className="h-control-md rounded-control border border-line-default bg-surface-recess px-4 text-body-md text-fg-default focus-ring"
        />
        {failed && (
          <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
            Couldn't subscribe. Try again.
          </p>
        )}
      </div>
      <Button type="submit" variant="primary" loading={loading} className="self-start">
        Subscribe
      </Button>
    </form>
  );
}
