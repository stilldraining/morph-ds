"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. The button is busy while onSubscribe is pending,
 * and ready again if it fails, with the address kept in the field so it can be tried again.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const id = useId();

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button is busy, so ignore it here.
        if (busy) return;
        setBusy(true);
        try {
          await onSubscribe(email);
          setEmail("");
        } catch {
          // The parent owns onSubscribe, so it reports the failure. Here the form just stays
          // filled in and the button is usable again.
        } finally {
          setBusy(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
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
          placeholder="you@example.com"
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring"
        />
        <Button type="submit" variant="primary" loading={busy}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
