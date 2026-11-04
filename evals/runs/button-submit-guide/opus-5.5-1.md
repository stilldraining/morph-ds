```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "subscribed" | "failed">("idle");
  const fieldId = useId();
  const messageId = useId();
  const busy = status === "busy";
  // Decided: a line under the field says how it went, until the address changes; success also clears the field.
  const message = status === "subscribed" ? "You're subscribed." : status === "failed" ? "Couldn't subscribe. Try again." : null;

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field can still submit while busy; ignore it.
        if (busy) return;
        setStatus("busy");
        try {
          await props.onSubscribe(email);
          setEmail("");
          setStatus("subscribed");
        } catch {
          setStatus("failed");
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={fieldId} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        <input
          id={fieldId}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setStatus("idle");
          }}
          // Read-only while busy: the address sent stays the one shown, and focus stays put.
          readOnly={busy}
          aria-describedby={messageId}
          // No field tokens yet: recess well, default line (strong on hover, focus), stretched to the button's height, px-related inset, browser focus ring.
          className="min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default hover:border-line-strong focus-visible:border-line-strong"
        />
        {/* Primary: subscribing is this form's one main action. */}
        <Button type="submit" variant="primary" loading={busy}>
          Subscribe
        </Button>
      </div>
      {/* Always in the page so screen readers hear each change; empty, it takes no room. */}
      <p id={messageId} role="status" className={cn("text-body-sm empty:sr-only", status === "failed" ? "text-fg-danger" : "text-fg-positive")}>
        {message}
      </p>
    </form>
  );
}
```
