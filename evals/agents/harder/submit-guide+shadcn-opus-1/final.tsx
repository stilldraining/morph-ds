"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setSubscribing(true);
        try {
          await onSubscribe(email);
        } finally {
          // Ready again whether it worked or not.
          setSubscribing(false);
        }
      }}
      className="flex w-full max-w-form flex-col gap-related"
    >
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        {/* No text field in the system yet: a plain input on the system's tokens, at the button's height. */}
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:border-line-strong focus-ring"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
