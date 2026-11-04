"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * An email field and a Subscribe button. While onSubscribe is pending the button is
 * busy and ignores clicks, including Enter in the field. If it rejects, the button is
 * ready again and the error propagates to the caller.
 */
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field still submits while busy, so guard here as well as on the button.
        if (submitting) return;
        setSubmitting(true);
        try {
          await onSubscribe(email.trim());
        } finally {
          setSubmitting(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={id} className="text-label-md text-fg-secondary">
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
          onChange={(event) => setEmail(event.target.value)}
          className="h-control-md min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary focus-ring"
        />
        <Button type="submit" variant="primary" loading={submitting}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
