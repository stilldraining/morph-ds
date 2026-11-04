```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const inputId = useId();
  const errorId = useId();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  // Decision: a failure shows a short message under the field and clears on the next edit or attempt; the email stays so it can be retried.
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Decision: Enter in the field submits too, so guard here as well as relying on the button ignoring clicks while loading.
        if (loading) return;
        setLoading(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          setFailed(true);
        } finally {
          setLoading(false);
        }
      }}
      className="flex max-w-form flex-col gap-group"
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={inputId} className="text-label-md text-fg-default">
          Email
        </label>
        {/* Decision: h-10 matches the md button (40px); the system has no text field yet, so this uses only token colours, corners and type. */}
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setFailed(false);
          }}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className="h-10 w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary focus-visible:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2"
        />
        {failed && (
          <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
            Couldn&apos;t subscribe. Please try again.
          </p>
        )}
      </div>
      {/* Decision: primary, as the one main action of this form; type="submit" because Button defaults to "button". */}
      <Button type="submit" variant="primary" loading={loading} className="self-start">
        Subscribe
      </Button>
    </form>
  );
}
```
