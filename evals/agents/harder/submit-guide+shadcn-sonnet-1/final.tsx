"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const inputId = useId();
  const errorId = useId();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  // Enter in the field submits too, so the button's own click guard isn't enough.
  const inFlight = useRef(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (inFlight.current) return;
        const email = new FormData(event.currentTarget).get("email") as string;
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
      className="flex flex-col gap-group"
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={inputId} className="text-label-md text-fg-default">
          Email
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className="focus-ring h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:bg-lift-hover aria-invalid:border-line-danger"
        />
        {failed && (
          <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
            Couldn&apos;t subscribe. Try again.
          </p>
        )}
      </div>
      <div className="flex justify-end">
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
