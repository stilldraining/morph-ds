"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. The button shows a spinner while onSubscribe is
 * pending and is usable again once it settles, whether it succeeded or failed.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const inputId = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter in the field submits even while the button is busy, so guard here too.
    if (pending) return;
    setPending(true);
    try {
      await onSubscribe(email);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-related">
      <label htmlFor={inputId} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex flex-col gap-related sm:flex-row">
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={cn(
            "h-control-md w-full min-w-0 rounded-control border border-line-default bg-surface-recess px-3",
            "text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring",
          )}
        />
        <Button type="submit" variant="primary" size="md" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
