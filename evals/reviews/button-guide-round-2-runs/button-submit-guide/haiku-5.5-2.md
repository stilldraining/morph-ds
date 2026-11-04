```tsx
"use client";

import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const inputId = useId();
  const errorId = useId();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter still submits while busy, so the guard lives here as well as on the button.
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await onSubscribe(email.trim());
      setEmail(""); // Decision: a successful subscribe clears the field.
    } catch {
      // Decision: a failure keeps the email and shows a short note, so the person can retry.
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-form flex-col gap-related">
      <label htmlFor={inputId} className="text-label-md text-fg-secondary">
        Email
      </label>
      <div className="flex gap-related">
        {/* Plain input: no field component yet. h-10 matches the md button; no field-size token exists. */}
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          readOnly={busy} // Decision: read-only while sending, so a success never wipes text typed next.
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className="h-10 min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary"
        />
        <Button type="submit" variant="primary" loading={busy}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
          Couldn't subscribe. Try again.
        </p>
      )}
    </form>
  );
}
```
