"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. The button is busy while onSubscribe is pending.
 * If it fails, the email stays in the field and the button can be used again.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [busy, setBusy] = React.useState(false);

  return (
    <form
      className="flex w-full max-w-form flex-col gap-related"
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits again even while the button is busy, so ignore it here.
        if (busy) return;
        const email = String(new FormData(event.currentTarget).get("email"));
        setBusy(true);
        try {
          await onSubscribe(email);
        } catch {
          // The caller reports the error. Here the form just goes back to ready.
        } finally {
          setBusy(false);
        }
      }}
    >
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          className="h-control-md w-full min-w-0 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default transition-state focus-ring"
        />
        <Button type="submit" variant="primary" loading={busy}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
