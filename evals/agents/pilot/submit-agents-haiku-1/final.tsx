"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

/** An email field and a Subscribe button. The button is busy while onSubscribe is pending, and ready again if it fails. */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const inputId = useId();

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button is busy, so ignore it here too.
        if (busy) return;
        setBusy(true);
        try {
          await onSubscribe(email.trim());
        } finally {
          setBusy(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={inputId} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex gap-related">
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="focus-ring h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary"
        />
        <Button type="submit" variant="primary" loading={busy}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
