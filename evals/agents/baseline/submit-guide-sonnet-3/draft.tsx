"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = useId();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button ignores clicks.
        if (pending) return;
        const email = String(new FormData(event.currentTarget).get("email") ?? "");
        setPending(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          setFailed(true);
        } finally {
          setPending(false);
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
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-describedby={failed ? `${id}-error` : undefined}
          className="focus-ring h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default transition-state placeholder:text-fg-tertiary hover:bg-lift-hover"
        />
        {failed && (
          <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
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
