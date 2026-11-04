"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = useId();
  const errorId = `${id}-error`;
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);
  // Enter in the field submits too, so the button's own loading state isn't enough to stop a second call.
  const pending = useRef(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (pending.current) return;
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
      className="flex w-full max-w-form flex-col gap-group"
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={id} className="text-label-md text-fg-default">
          Email
        </label>
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className="h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:bg-lift-hover focus-ring focus-visible:border-line-focus aria-invalid:border-line-danger"
        />
        {failed && (
          <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
            Couldn&apos;t subscribe. Try again.
          </p>
        )}
      </div>
      <Button type="submit" variant="primary" loading={subscribing} className="self-start">
        Subscribe
      </Button>
    </form>
  );
}
