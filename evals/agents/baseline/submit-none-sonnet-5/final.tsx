"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/** Subscribes an email address. The button is busy while onSubscribe is pending and usable again if it rejects. */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const errorId = `${id}-error`;
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-form flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex items-start gap-related">
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className="text-body-md h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-lift px-3 text-fg-default transition-state placeholder:text-fg-tertiary hover:bg-lift-hover focus-ring aria-invalid:border-line-danger"
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
          Couldn&apos;t subscribe. Try again.
        </p>
      )}
    </form>
  );
}
