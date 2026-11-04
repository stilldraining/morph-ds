"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. While onSubscribe is pending the button shows
 * its busy state and ignores further submits. If it rejects, the form goes back to
 * its idle state so the button can be used again.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  // State updates land after the next render, so a ref stops a second submit (Enter
  // pressed twice, say) slipping in before the button shows busy.
  const pendingRef = React.useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;
    pendingRef.current = true;
    setPending(true);
    try {
      await onSubscribe(email);
    } catch {
      // The email stays in the field, so the reader can submit again.
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex items-center gap-related">
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring"
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
