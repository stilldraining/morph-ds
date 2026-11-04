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
        if (busy) return;
        setBusy(true);
        try {
          await onSubscribe(email);
        } catch {
          // The caller reports the failure. Here the form only has to be usable again, with the email kept.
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
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="focus-ring h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary"
        />
        <Button type="submit" variant="primary" loading={busy}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
