"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  // State lags a render behind, so a fast double submit is stopped here.
  const pending = React.useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setLoading(true);
    setFailed(false);
    try {
      await onSubscribe(email);
      setEmail("");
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
      <div className="flex flex-col gap-related sm:flex-row">
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          readOnly={loading}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? `${id}-error` : undefined}
          onChange={(event) => setEmail(event.target.value)}
          className={
            "h-control-md min-w-0 flex-1 rounded-control border bg-lift px-3 text-body-sm text-fg-default transition-state focus-ring placeholder:text-fg-tertiary hover:bg-lift-hover " +
            (failed ? "border-line-danger" : "border-line-default")
          }
        />
        <Button type="submit" variant="primary" loading={loading}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={`${id}-error`} role="alert" className="text-caption text-fg-danger">
          Couldn&apos;t subscribe. Try again.
        </p>
      )}
    </form>
  );
}
