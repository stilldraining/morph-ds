"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const pending = useRef(false);
  const id = useId();

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field can submit again while the button is busy.
        if (pending.current) return;
        pending.current = true;
        setSubscribing(true);
        try {
          await onSubscribe(email);
        } finally {
          pending.current = false;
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
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-control-md w-full rounded-control border border-line-default bg-surface-1 px-3 text-body-md text-fg-default placeholder:text-fg-tertiary focus-ring"
        />
      </div>
      <div className="flex justify-end">
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
