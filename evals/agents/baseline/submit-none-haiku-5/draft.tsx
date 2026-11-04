"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. While onSubscribe is pending the button shows
 * its busy state and ignores clicks; if it rejects, the form is usable again.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter in the field submits even while a request is in flight, so guard here too.
    if (pending) return;
    setPending(true);
    try {
      await onSubscribe(email.trim());
    } catch {
      // The caller owns error reporting; the form just becomes usable again.
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-related" noValidate={false}>
      <label htmlFor={id} className="text-label-md text-fg-default">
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
          disabled={pending}
          onChange={(event) => setEmail(event.target.value)}
          className={cn(
            "h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring disabled:cursor-not-allowed disabled:text-fg-disabled",
          )}
        />
        <Button type="submit" variant="primary" size="md" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
