"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [subscribing, setSubscribing] = useState(false);
  // The busy button ignores clicks, but Enter in the field still submits; this stops a second request.
  const pending = useRef(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (pending.current) return;
        const email = String(new FormData(event.currentTarget).get("email") ?? "");
        pending.current = true;
        setSubscribing(true);
        try {
          await onSubscribe(email);
        } finally {
          // Ready again whether it worked or failed.
          pending.current = false;
          setSubscribing(false);
        }
      }}
      className="flex w-full max-w-form flex-col gap-related"
    >
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        {/* No text field component yet: a plain input on the system's control height, edges and type. */}
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state hover:border-line-strong focus-ring"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
