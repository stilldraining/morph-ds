"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const id = useId();

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (subscribing) return;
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
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-control-md rounded-control border border-line-default bg-surface-recess px-4 text-body-md text-fg-default focus-ring"
        />
      </div>
      <Button type="submit" variant="primary" loading={subscribing}>
        Subscribe
      </Button>
    </form>
  );
}
