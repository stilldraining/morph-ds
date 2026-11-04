"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [subscribing, setSubscribing] = useState(false);
  const id = useId();
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits too, and the button's own loading state doesn't stop that.
        if (subscribing) return;
        const email = String(new FormData(event.currentTarget).get("email") ?? "");
        setSubscribing(true);
        try {
          await onSubscribe(email);
        } catch {
          // The caller owns reporting the failure; here the button just becomes usable again.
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
          autoComplete="email"
          required
          className="h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default transition-state focus-ring hover:bg-lift-hover"
        />
      </div>
      <Button type="submit" variant="primary" loading={subscribing}>
        Subscribe
      </Button>
    </form>
  );
}
