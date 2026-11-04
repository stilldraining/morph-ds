```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const emailId = useId();
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field can still submit while busy, so guard here as well as on the button.
        if (subscribing) return;
        const email = new FormData(event.currentTarget).get("email");
        if (typeof email !== "string") return;
        setFailed(false);
        setSubscribing(true);
        try {
          await onSubscribe(email);
          // On success nothing changes here: the caller decides what confirms it (a toast, a redirect).
        } catch {
          // On failure the email stays and a short message says so; finally frees the button either way.
          setFailed(true);
        } finally {
          setSubscribing(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={emailId} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        {/* No text-field tokens yet: px-3 is the one raw value, height comes from stretching to the Button, and the browser's focus ring stays. */}
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          className="min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default"
        />
        {/* Primary: Subscribe is the form's one action (one primary per view). */}
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p role="alert" className="text-body-sm text-fg-danger">
          Could not subscribe. Try again.
        </p>
      )}
    </form>
  );
}
```
