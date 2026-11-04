```tsx
"use client";

import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

type Status = "idle" | "pending" | "subscribed" | "failed";

const SUBSCRIBED = "Thanks, you're subscribed.";
const FAILED = "Couldn't subscribe. Please try again.";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const fieldId = useId();
  const noteId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const pending = status === "pending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Pressing Enter in the field submits too, and the busy button only ignores clicks, so guard here as well.
    if (pending) return;
    setStatus("pending");
    try {
      await onSubscribe(email);
      // Decided: on success the field clears and a short confirmation shows, since the props give no other way to say it worked.
      setEmail("");
      setStatus("subscribed");
    } catch {
      // Decided: on failure the typed email stays, a generic message shows and the button is ready again; logging is the caller's job.
      setStatus("failed");
    }
  }

  return (
    // Decided: validation is the browser's own (type email, required), with no custom message.
    <form onSubmit={handleSubmit} className="flex w-full max-w-form flex-col gap-related">
      <label htmlFor={fieldId} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        {/* Decided: no height class (it stretches to the Button's height); px-3 as there is no field token yet; the focus ring is left untouched. */}
        <input
          id={fieldId}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          readOnly={pending} // Not disabled: that would drop the focus, and what is shown stays what was sent.
          aria-describedby={status === "failed" ? noteId : undefined}
          className="min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default"
        />
        {/* Decided: primary, as Subscribe is this form's one main action; keep it the only primary in its view. */}
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
      {status === "failed" && (
        <p id={noteId} role="alert" className="text-body-sm text-fg-danger">
          {FAILED}
        </p>
      )}
      {status === "subscribed" && (
        <p role="status" className="text-body-sm text-fg-positive">
          {SUBSCRIBED}
        </p>
      )}
    </form>
  );
}
```
