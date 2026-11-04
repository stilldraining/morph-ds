"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email signup. Subscribing is busy until onSubscribe settles; a failure leaves the
 * email in place and the button ready to try again. The caller reports the failure.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const id = React.useId();

  return (
    <form
      className="flex flex-col gap-related"
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button is busy, so ignore it here.
        if (pending) return;
        setPending(true);
        try {
          await onSubscribe(email);
        } catch {
          // Failed: nothing to do here beyond becoming ready again.
        } finally {
          setPending(false);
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
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="focus-ring h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state"
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
