"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. The button shows it's busy while onSubscribe
 * runs, and is ready again when it settles. A failure leaves the email in place so it
 * can be tried again.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button is busy, so ignore that.
        if (busy) return;
        setBusy(true);
        try {
          await onSubscribe(email);
        } finally {
          setBusy(false);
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
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="focus-ring h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state"
        />
        <Button type="submit" variant="primary" loading={busy}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
