```tsx
"use client";

import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const messageId = `${id}-message`;
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<"subscribed" | "failed" | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter in the field submits too, so a second submit while busy is ignored here.
    if (pending) return;
    setPending(true);
    setResult(null);
    try {
      await props.onSubscribe(email);
      // Decided: success clears the field and confirms with a status line below.
      setEmail("");
      setResult("subscribed");
    } catch {
      // Decided: a failure shows a generic line and keeps the email, so trying again is one press.
      setResult("failed");
    } finally {
      // Busy ends either way, so the button is usable again after a failure.
      setPending(false);
    }
  }

  return (
    <form aria-label="Newsletter" onSubmit={handleSubmit} className="flex w-full max-w-form flex-col gap-related">
      <div className="flex items-end gap-related">
        <div className="flex min-w-0 flex-1 flex-col gap-related">
          <label htmlFor={id} className="text-label-md text-fg-default">
            Email
          </label>
          {/* Decided: no text field component yet, so a plain input on the system's tokens, 40px like the md Button. */}
          {/* Decided: the browser's own email check runs first; read-only, not disabled, while busy so focus stays put. */}
          <input
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            required
            readOnly={pending}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setResult(null);
            }}
            aria-describedby={result === "failed" ? messageId : undefined}
            className="h-10 w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default hover:border-line-strong focus-visible:border-line-strong"
          />
        </div>
        {/* Decided: primary, as this is the form's one action (use secondary if the page already has a primary). */}
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
      {result === "failed" && (
        <p id={messageId} role="alert" className="text-body-sm text-fg-danger">
          Could not subscribe. Try again.
        </p>
      )}
      {result === "subscribed" && (
        <p role="status" className="text-body-sm text-fg-positive">
          You are subscribed.
        </p>
      )}
    </form>
  );
}
```
