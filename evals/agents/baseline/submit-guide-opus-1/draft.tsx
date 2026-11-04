"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);
  // Enter in the field submits too, and the button's loading only stops clicks.
  const pending = useRef(false);
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (pending.current) return;
        const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
        pending.current = true;
        setSubscribing(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          setFailed(true);
        } finally {
          pending.current = false;
          setSubscribing(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        {/* No text field in the system yet: a plain input at the button's height. */}
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          spellCheck={false}
          aria-describedby={failed ? errorId : undefined}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong"
        />
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
          Couldn't subscribe. Try again.
        </p>
      )}
    </form>
  );
}
