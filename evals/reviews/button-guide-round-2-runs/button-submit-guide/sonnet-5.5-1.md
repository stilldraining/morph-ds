```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = useId();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits too, and the button only ignores clicks, so guard here against a second call while pending.
        if (loading) return;
        setLoading(true);
        setFailed(false);
        try {
          await onSubscribe(email);
          // Decided: clear the field after a successful subscribe; the caller decides what else to show.
          setEmail("");
        } catch {
          // Decided: show a short message beside the field and keep the typed email; the button is ready again below.
          setFailed(true);
        } finally {
          setLoading(false);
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
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? `${id}-error` : undefined}
          className="h-10 w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary hover:border-line-strong focus-visible:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg-brand"
        />
        {failed && (
          <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
            Couldn&apos;t subscribe. Try again.
          </p>
        )}
      </div>
      {/* The one primary button in this form; type="submit" because Button defaults to "button". */}
      <Button type="submit" variant="primary" loading={loading} className="self-start">
        Subscribe
      </Button>
    </form>
  );
}
```
