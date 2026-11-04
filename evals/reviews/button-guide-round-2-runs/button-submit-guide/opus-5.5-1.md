```tsx
"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type Status = "idle" | "pending" | "done" | "failed";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  // A ref as well as state: pressing Enter in the field can submit again before the re-render lands.
  const pending = useRef(false);
  const inputId = useId();
  const messageId = useId();

  const pendingNow = status === "pending";

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (pending.current) return;
        pending.current = true;
        setStatus("pending");
        try {
          await onSubscribe(email.trim());
          // Decided: on success, clear the field and confirm in a quiet line below.
          setEmail("");
          setStatus("done");
        } catch {
          // Decided: on failure, keep what was typed and say so below; the button is ready again.
          setStatus("failed");
        } finally {
          pending.current = false;
        }
      }}
      className="flex max-w-form flex-col gap-related"
    >
      <label htmlFor={inputId} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex items-center gap-related">
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "failed" || status === "done") setStatus("idle");
          }}
          // Decided: read-only (not disabled) while sending, so it keeps focus and the sent value can't change.
          readOnly={pendingNow}
          aria-invalid={status === "failed" || undefined}
          aria-describedby={status === "failed" || status === "done" ? messageId : undefined}
          // Decided: the reference names no control-height or padding tokens, so h-10 matches the md Button (40px) and px-3 pads it.
          className={cn(
            "h-10 min-w-0 flex-1 rounded-control border border-line-default bg-surface-1 px-3",
            "text-body-md text-fg-default placeholder:text-fg-tertiary",
            "hover:border-line-strong focus-visible:border-line-strong",
            status === "failed" && "border-line-strong",
          )}
          placeholder="you@example.com"
        />
        {/* Decided: secondary, not primary: a newsletter form usually sits on a page that has its own main action. */}
        <Button type="submit" loading={pendingNow}>
          Subscribe
        </Button>
      </div>
      {/* Always in the DOM so screen readers announce the change when it fills. */}
      <p
        id={messageId}
        role="status"
        className={cn("text-body-sm", status === "failed" ? "text-fg-danger" : "text-fg-secondary")}
      >
        {status === "failed" && "That didn't go through. Try again."}
        {status === "done" && "You're subscribed."}
      </p>
    </form>
  );
}
```
