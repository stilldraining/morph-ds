```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const [pending, setPending] = useState(false);
  // Decided: a failure shows a short inline message under the field, since the brief only says the button must be usable again.
  const [failed, setFailed] = useState(false);
  const inputId = useId();
  const errorId = useId();

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits too, and a loading Button only ignores clicks, so guard here against double submits.
        if (pending) return;
        const email = new FormData(event.currentTarget).get("email");
        if (typeof email !== "string") return;
        setPending(true);
        setFailed(false);
        try {
          await onSubscribe(email.trim());
        } catch {
          setFailed(true);
        } finally {
          setPending(false);
        }
      }}
      className="flex w-full max-w-form flex-col gap-group"
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={inputId} className="text-label-md text-fg-default">
          Email
        </label>
        {/* No text field component yet: a plain input on system tokens. Focus shows as a stronger border; the field stays editable while busy so a typo can be fixed. */}
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className="h-10 w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default outline-none placeholder:text-fg-tertiary hover:border-line-strong focus-visible:border-line-strong aria-invalid:border-line-strong"
        />
        {failed && (
          <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
            Couldn't subscribe. Please try again.
          </p>
        )}
      </div>
      {/* The one primary action of this form (assumes it is the main action in its view). Default type is "button", so submit is explicit. */}
      <Button type="submit" variant="primary" loading={pending} className="self-start">
        Subscribe
      </Button>
    </form>
  );
}
```
