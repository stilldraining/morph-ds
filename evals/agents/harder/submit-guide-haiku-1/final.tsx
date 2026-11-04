"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. While the subscribe call is pending the button
 * is busy; if it fails, the message shows and the button can be used again.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits the form even while the button is busy, so guard here too.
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
      className="flex flex-col gap-related"
    >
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
          aria-invalid={failed || undefined}
          aria-describedby={failed ? `${id}-error` : undefined}
          className="focus-ring h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default"
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
          Couldn&apos;t subscribe. Try again.
        </p>
      )}
    </form>
  );
}
