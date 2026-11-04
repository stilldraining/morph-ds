"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  // State lags a render behind, so a fast second submit could slip through; the ref doesn't.
  const pending = React.useRef(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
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
    <form onSubmit={submit} className="flex w-full max-w-form flex-col gap-related">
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
        className="focus-ring h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-sm text-fg-default transition-state placeholder:text-fg-tertiary hover:bg-lift-hover aria-invalid:border-line-danger"
      />
      {failed && (
        <p id={`${id}-error`} role="alert" className="text-caption text-fg-danger">
          Couldn&apos;t subscribe. Please try again.
        </p>
      )}
      <Button type="submit" variant="primary" loading={loading}>
        Subscribe
      </Button>
    </form>
  );
}
