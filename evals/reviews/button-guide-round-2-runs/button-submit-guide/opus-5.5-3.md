```tsx
"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = useId();
  const inputId = `${id}-email`;
  const errorId = `${id}-error`;
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  // A ref as well as state, so Enter pressed twice before the re-render can't send twice.
  const busy = useRef(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (busy.current) return;
        const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
        busy.current = true;
        setPending(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          // Decided: a failure is said in one line under the field, and the button is ready again.
          setFailed(true);
        } finally {
          busy.current = false;
          setPending(false);
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={inputId} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex items-center gap-related">
        {/* Decided: no text field component yet, so only system tokens; padding uses the 8px "related" space, and the browser's own focus outline is kept. */}
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className={cn(
            "min-w-0 flex-1 rounded-control border bg-surface-recess px-related py-related text-body-md text-fg-default placeholder:text-fg-tertiary",
            failed ? "border-line-strong" : "border-line-default",
          )}
        />
        {/* The one main action in this view, so primary. */}
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p id={errorId} role="alert" className="text-body-sm text-fg-danger">
          Couldn&apos;t subscribe. Try again.
        </p>
      )}
    </form>
  );
}
```
