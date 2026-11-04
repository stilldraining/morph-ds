"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [email, setEmail] = React.useState("");
  const [subscribing, setSubscribing] = React.useState(false);
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button is busy, so guard here too.
        if (subscribing) return;
        setSubscribing(true);
        try {
          await onSubscribe(email.trim());
        } finally {
          setSubscribing(false);
        }
      }}
      className="flex max-w-form flex-col gap-group"
    >
      <label className="flex flex-col gap-related text-label-md text-fg-secondary">
        Email
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="focus-ring h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary"
        />
      </label>
      <div>
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
