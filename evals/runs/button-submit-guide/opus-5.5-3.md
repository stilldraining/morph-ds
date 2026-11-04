```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"ready" | "sending" | "subscribed" | "failed">("ready");
  const sending = status === "sending";
  // The outcome shows in a line under the field, appearing without motion: on success the field clears; on failure the email stays, to try again.
  const outcome = status === "subscribed" ? "Thanks for subscribing." : status === "failed" ? "Couldn't subscribe. Try again." : null;

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        // A second submit while sending (Enter in the field) is ignored, so it never sends twice.
        if (sending) return;
        setStatus("sending");
        try {
          await props.onSubscribe(email);
          setEmail("");
          setStatus("subscribed");
        } catch {
          setStatus("failed");
        }
      }}
      className="max-w-form"
    >
      <div className="flex flex-col gap-related">
        <label htmlFor={id} className="text-label-md text-fg-default">
          Email
        </label>
        <div className="flex gap-related">
          {/* A plain field in the system's names: recess surface, default line, control corners; its inset is the related space, as no field padding is named. */}
          {/* The row stretches it to the button's height so the two line up; focus draws a brand outline, as no focus-ring token is named. */}
          <input
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            // The browser checks the address (required, type="email") before onSubscribe is called.
            required
            // Read-only while sending, so the address sent is the one shown.
            readOnly={sending}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg-brand"
          />
          {/* Primary: Subscribe is this form's one main action. */}
          <Button type="submit" variant="primary" loading={sending}>
            Subscribe
          </Button>
        </div>
      </div>
      <p role="status" className={cn("text-body-sm", outcome && "mt-related", status === "failed" ? "text-fg-danger" : "text-fg-positive")}>
        {outcome}
      </p>
    </form>
  );
}
```
