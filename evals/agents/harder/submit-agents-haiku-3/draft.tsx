"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

/** An email field and a Subscribe button. The button is busy while `onSubscribe` is pending. */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const inputId = useId();
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while busy, so ignore it here too.
        if (pending) return;
        setPending(true);
        try {
          await onSubscribe(email);
        } finally {
          setPending(false);
        }
      }}
      className="flex flex-col gap-related"
    >
      <label htmlFor={inputId} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex gap-related">
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-group text-body-md text-fg-default transition-state placeholder:text-fg-tertiary focus-ring"
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
