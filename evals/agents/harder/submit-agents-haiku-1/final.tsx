"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const inputId = useId();

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button is busy, so guard here too.
        if (busy) return;
        setBusy(true);
        try {
          await onSubscribe(email);
        } finally {
          setBusy(false);
        }
      }}
      className="flex flex-col gap-related max-w-form"
    >
      <label htmlFor={inputId} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex items-center gap-related">
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-4 text-body-md text-fg-default placeholder:text-fg-tertiary focus-ring"
        />
        <Button type="submit" variant="primary" loading={busy}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
