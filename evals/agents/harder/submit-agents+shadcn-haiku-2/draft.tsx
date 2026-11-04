"use client";

import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter in the field still submits while the button is busy, so guard here too.
    if (pending) return;
    setPending(true);
    try {
      await onSubscribe(email);
    } catch {
      // Keep the address in the field so it can be sent again; the button is ready once more.
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={subscribe} className="flex items-end gap-related max-w-form">
      <div className="flex min-w-0 flex-1 flex-col gap-related">
        <label htmlFor={id} className="text-label-md text-fg-default">
          Email
        </label>
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-control-md w-full min-w-0 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default transition-state focus-ring"
        />
      </div>
      <Button type="submit" variant="primary" loading={pending}>
        Subscribe
      </Button>
    </form>
  );
}
