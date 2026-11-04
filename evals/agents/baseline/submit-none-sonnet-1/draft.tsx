"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  // State lags a render behind, so a fast second submit (Enter twice) is caught here.
  const pending = React.useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setLoading(true);
    setFailed(false);
    try {
      await onSubscribe(email);
    } catch {
      setFailed(true);
    } finally {
      pending.current = false;
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-form flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <input
        id={id}
        name="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={failed || undefined}
        aria-describedby={failed ? `${id}-error` : undefined}
        className={
          "h-control-md w-full rounded-control border bg-lift px-3 text-body-sm text-fg-default placeholder:text-fg-tertiary transition-state focus-ring " +
          (failed ? "border-line-danger" : "border-line-default hover:border-line-strong")
        }
      />
      {failed && (
        <p id={`${id}-error`} role="alert" className="text-caption text-fg-danger">
          Couldn&apos;t subscribe. Try again.
        </p>
      )}
      <Button type="submit" variant="primary" loading={loading}>
        Subscribe
      </Button>
    </form>
  );
}
