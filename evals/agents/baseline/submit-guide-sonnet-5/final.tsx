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
        // Enter in the field submits too, so the button's own busy state isn't enough.
        if (subscribing) return;
        const email = new FormData(event.currentTarget).get("email") as string;
        setSubscribing(true);
        try {
          await onSubscribe(email);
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
          className="h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:bg-lift-hover focus-ring"
        />
      </div>
      <Button type="submit" variant="primary" loading={subscribing} className="self-start">
        Subscribe
      </Button>
    </form>
  );
}
