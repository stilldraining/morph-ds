"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. The button is busy from submit until
 * onSubscribe settles, and is usable again after a failure.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const id = React.useId();

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (pending) return;
        setPending(true);
        try {
          await onSubscribe(email);
        } finally {
          setPending(false);
        }
      }}
      className="flex items-end gap-related"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-related">
        <label htmlFor={id} className="text-label-md text-fg-secondary">
          Email
        </label>
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="h-control-md w-full rounded-control border border-line-default bg-surface-1 px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring"
        />
      </div>
      <Button type="submit" variant="primary" loading={pending}>
        Subscribe
      </Button>
    </form>
  );
}
