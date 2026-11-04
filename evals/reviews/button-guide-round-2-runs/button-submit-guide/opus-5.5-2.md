```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = useId();
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (subscribing) return;
        setSubscribing(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          // Decided: a failure is caught (no unhandled rejection) and said in a line under the field; the button is ready again.
          setFailed(true);
        } finally {
          setSubscribing(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={`${id}-email`} className="text-label-md text-fg-default">
        Email
      </label>
      {/* The row stretches its items, so the input takes the button's height without a size of its own. */}
      <div className="flex gap-related">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? `${id}-error` : undefined}
          // Decided: no padding or focus tokens are given for fields, so it uses the 8px spacing name and keeps the browser's focus ring.
          className={cn(
            "min-w-0 flex-1 rounded-control border bg-surface-0 px-related text-body-md text-fg-default placeholder:text-fg-tertiary",
            failed ? "border-line-strong" : "border-line-default",
          )}
        />
        {/* Decided: Subscribe is this form's one main action, so it's the primary button. */}
        <Button type="submit" variant="primary" loading={subscribing}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={`${id}-error`} role="alert" className="text-body-sm text-fg-danger">
          Couldn&apos;t subscribe. Try again.
        </p>
      )}
    </form>
  );
}
```
