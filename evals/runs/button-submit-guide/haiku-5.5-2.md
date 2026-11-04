```tsx
"use client";

import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = useId();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Decided: a busy form ignores another submit, Enter in the field included.
    if (pending) return;
    setPending(true);
    setFailed(false);
    try {
      await onSubscribe(email);
    } catch {
      // Decided: a failure also shows a short message, since the button alone would not say why nothing happened.
      setFailed(true);
    } finally {
      // Decided: on success the address stays in the field and the button is ready again; the page decides what follows.
      setPending(false);
    }
  }

  return (
    <form onSubmit={subscribe} className="flex max-w-form flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-default">
        Email
      </label>
      <div className="flex gap-related">
        {/* Decided: no field size is named yet, so the input stretches to the Button's height and takes px-gutter as its inset. */}
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-w-0 flex-1 rounded-control border border-line-default bg-surface-recess px-gutter text-body-md text-fg-default focus:border-line-strong"
        />
        <Button type="submit" variant="primary" loading={pending}>
          Subscribe
        </Button>
      </div>
      {failed && (
        <p role="alert" className="text-body-sm text-fg-danger">
          Subscribing failed. Try again.
        </p>
      )}
    </form>
  );
}
```
