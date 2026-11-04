"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const id = useId();
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (busy) return;
        const email = new FormData(event.currentTarget).get("email");
        setBusy(true);
        try {
          await onSubscribe(String(email));
        } catch {
          // The button is ready again; the caller decides how to report the failure.
        } finally {
          setBusy(false);
        }
      }}
      className="flex max-w-form flex-col gap-group"
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={id} className="text-label-md text-fg-default">
          Email
        </label>
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          className="h-10 rounded-control border border-line-default bg-surface-1 px-3 text-body-md text-fg-default transition-state focus-ring"
        />
      </div>
      <div className="flex justify-end">
        <Button type="submit" variant="primary" loading={busy}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
