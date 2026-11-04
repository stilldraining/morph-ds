"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [subscribing, setSubscribing] = useState(false);
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (subscribing) return;
        const email = String(new FormData(event.currentTarget).get("email") ?? "");
        setSubscribing(true);
        try {
          await onSubscribe(email);
        } catch {
          // The caller reports the failure; the button is ready again below.
        } finally {
          setSubscribing(false);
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
          className="h-10 rounded-control border border-line-default bg-surface-1 px-3 text-body-md text-fg-default transition-state focus-ring hover:border-line-strong"
        />
      </div>
      <Button type="submit" variant="primary" loading={subscribing}>
        Subscribe
      </Button>
    </form>
  );
}
