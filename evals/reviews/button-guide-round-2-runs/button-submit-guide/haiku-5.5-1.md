```tsx
// components/newsletter-form.tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field still submits while busy, so the form ignores it too.
        if (pending) return;
        setPending(true);
        setFailed(false);
        try {
          // Trimmed, so a space pasted with the address doesn't reach the server.
          await props.onSubscribe(email.trim());
          // Clears on success; no success message, since none was asked for.
          setEmail("");
        } catch {
          // Keeps the address so it can be tried again; the button is ready again in finally.
          setFailed(true);
        } finally {
          setPending(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <div className="flex items-end gap-related">
        <div className="flex min-w-0 flex-1 flex-col gap-related">
          <label htmlFor={id} className="text-label-md text-fg-secondary">
            Email
          </label>
          {/* Padding is a Tailwind spacing number: the reference names no control padding, so the owner should confirm it. No focus styles of its own; the browser's focus ring shows. No motion yet: none decided for fields. */}
          <input
            id={id}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={failed || undefined}
            className="w-full rounded-control border border-line-default bg-surface-recess px-3 py-2 text-body-md text-fg-default placeholder:text-fg-tertiary"
          />
        </div>
        <Button type="submit" variant="primary" loading={pending}>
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
