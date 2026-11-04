"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  // State lags a render behind, so a fast double submit needs this to be caught.
  const inFlight = React.useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setFailed(false);
    try {
      await onSubscribe(email);
      setEmail("");
    } catch {
      setFailed(true);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-form flex-col gap-related">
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
        <p id={`${id}-error`} role="alert" className="text-caption text-fg-danger">
          Couldn&apos;t subscribe. Please try again.
        </p>
      )}
      <Button type="submit" variant="primary" loading={pending}>
        Subscribe
      </Button>
    </form>
  );
}
