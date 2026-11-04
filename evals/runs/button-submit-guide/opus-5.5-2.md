```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Decided: a submit while one is pending is ignored, as Enter in the field may still submit the form.
        if (subscribing) return;
        const email = String(new FormData(event.currentTarget).get("email"));
        setFailed(false);
        setSubscribing(true);
        try {
          // Decided: success is the caller's to show (a thank-you, or swapping the form out); the form just makes its button ready again.
          await props.onSubscribe(email);
        } catch {
          // Decided: a failure is caught and said under the field rather than left unhandled, and the email stays for another try.
          setFailed(true);
        } finally {
          setSubscribing(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        {/* Decided: the field is recessed (surface-recess); with no height or padding token, it takes the md Button's 40px (the row stretches it) and px-related inside. */}
        {/* Decided: no focus-ring token is named, so the field keeps its default focus outline rather than an invented ring. */}
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          className="min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default"
        />
        {/* Decided: primary, as Subscribe is this form's one main action. */}
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p role="alert" className="text-body-sm text-fg-danger">
          Couldn’t subscribe. Try again.
        </p>
      )}
    </form>
  );
}
```
