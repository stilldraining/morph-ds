"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  // Enter in the field submits without going through the button, so loading alone doesn't stop a second submit.
  const inFlight = useRef(false);
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (inFlight.current) return;
        const email = new FormData(event.currentTarget).get("email");
        if (typeof email !== "string") return;
        inFlight.current = true;
        setPending(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          setFailed(true);
        } finally {
          inFlight.current = false;
          setPending(false);
        }
      }}
      className="flex max-w-form flex-col gap-group"
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={id} className="text-label-md text-fg-default">
          Email
        </label>
        {/* No text field component yet: a plain input on the system's tokens, the height of a md button. */}
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className={`h-control-md w-full rounded-control border bg-lift px-3 text-body-md text-fg-default transition-state focus-ring placeholder:text-fg-tertiary ${
            failed ? "border-line-danger" : "border-line-default hover:bg-lift-hover"
          }`}
        />
        {failed && (
          <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
            Couldn&apos;t subscribe. Try again.
          </p>
        )}
      </div>
      <Button type="submit" variant="primary" loading={pending}>
        Subscribe
      </Button>
    </form>
  );
}
