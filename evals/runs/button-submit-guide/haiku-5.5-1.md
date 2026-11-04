```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = useId();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      className="flex max-w-form flex-col gap-related"
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the field submits even while the button is busy, so ignore it until the request settles.
        if (pending) return;
        setPending(true);
        setFailed(false);
        try {
          await onSubscribe(email);
          // On success the field clears; any confirmation message is up to the caller.
          setEmail("");
        } catch {
          // On failure a short message shows, and the finally below makes the button usable again.
          setFailed(true);
        } finally {
          setPending(false);
        }
      }}
    >
      <label htmlFor={id} className="text-label-md text-fg-default">Email</label>
      <div className="flex items-stretch gap-related">
        {/* A plain input until the text field exists: system tokens, a raw px-3 inset, and the row stretches it to the Button's height. */}
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-w-0 flex-1 rounded-control border border-line-strong bg-surface-recess px-3 text-body-md text-fg-default"
        />
        {/* Primary: it is this form's one main action, and type="submit" makes it submit the form. */}
        <Button type="submit" variant="primary" loading={pending}>Subscribe</Button>
      </div>
      {/* No motion of its own: the Button animates, and the message appears at once. */}
      {failed && <p role="alert" className="text-body-sm text-fg-danger">Subscribing failed. Try again.</p>}
    </form>
  );
}
```
