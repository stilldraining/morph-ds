"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. The button is busy while onSubscribe is pending,
 * and ready again if it fails, so the reader can retry.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [subscribing, setSubscribing] = React.useState(false);
  const id = React.useId();

  return (
    <form
      className="flex flex-col gap-related"
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits too, so ignore a second submit while one is pending.
        if (subscribing) return;
        const email = new FormData(event.currentTarget).get("email") as string;
        setSubscribing(true);
        try {
          await onSubscribe(email);
        } finally {
          setSubscribing(false);
        }
      }}
    >
      <label htmlFor={id} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex gap-related">
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className="focus-ring h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
