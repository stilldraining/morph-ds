```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = useId();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  // Stacked above the button, since no input height is named yet; px-gutter stands in as the inset until one is.
  return (
    <form
      className="flex w-full max-w-form flex-col gap-group"
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits again while a request is in flight, so a second submit is ignored.
        if (pending) return;
        setPending(true);
        setFailed(false);
        try {
          await onSubscribe(email);
          // Success clears the field; anything more, such as a thank-you, is for the caller to show.
          setEmail("");
        } catch {
          // A failure shows a short note in place, and finally returns the button to use.
          setFailed(true);
        } finally {
          setPending(false);
        }
      }}
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={`${id}-email`} className="text-label-md text-fg-secondary">
          Email
        </label>
        {/* The browser checks the address (required, type="email") before the submit runs. */}
        {/* Focus keeps the browser's ring and adds a stronger border: no input focus style is named yet. */}
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed}
          aria-describedby={failed ? `${id}-error` : undefined}
          className="w-full rounded-control border border-line-default bg-surface-recess px-gutter text-body-md text-fg-default focus:border-line-strong"
        />
        {failed && (
          <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
            Subscribing failed. Try again.
          </p>
        )}
      </div>
      <Button type="submit" variant="primary" loading={pending} className="self-start">
        Subscribe
      </Button>
    </form>
  );
}
```
