"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const [subscribing, setSubscribing] = useState(false);
  const id = useId();
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // The button ignores clicks while loading, but Enter in the field still submits.
        if (subscribing) return;
        const email = String(new FormData(event.currentTarget).get("email") ?? "");
        setSubscribing(true);
        try {
          await onSubscribe(email);
        } finally {
          setSubscribing(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        {/* No text field in the system yet: a plain input on the control height, corners and edges. */}
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state hover:border-line-strong focus-ring"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
