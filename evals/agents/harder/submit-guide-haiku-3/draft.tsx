"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. The button shows it's busy while onSubscribe
 * runs, and is ready again once it settles, whether it succeeded or failed.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [subscribing, setSubscribing] = React.useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits too, so ignore it while a subscribe is still in flight.
        if (subscribing) return;
        setSubscribing(true);
        try {
          await onSubscribe(email);
        } finally {
          setSubscribing(false);
        }
      }}
      className="flex flex-col gap-related"
    >
      <label htmlFor={id} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex gap-related">
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="focus-ring transition-state h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
