```tsx
"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function NewsletterForm(props: {
  onSubscribe: (email: string) => Promise<void>;
}) {
  const { onSubscribe } = props;
  const inputId = useId();
  const errorId = useId();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  // Decision: a ref guards against double submits (e.g. pressing Enter twice) before state re-renders.
  const inFlight = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setFailed(false);
    try {
      await onSubscribe(email);
      // Decision: on success, clear the field so the form is ready for another address.
      setEmail("");
    } catch {
      // Decision: keep the typed email and show a short error; the button is usable again below.
      setFailed(true);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          Email
        </label>
        {/* Decision: token class names (border-input, bg-background, ring) follow the shadcn-style names; adjust if the system names them differently. */}
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed || undefined}
          aria-describedby={failed ? errorId : undefined}
          className={cn(
            "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground",
            "placeholder:text-muted-foreground",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            "aria-[invalid=true]:border-destructive",
          )}
        />
      </div>

      {failed ? (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          Something went wrong. Please try again.
        </p>
      ) : null}

      {/* Decision: busy is shown with aria-busy plus a spinner and the button is disabled while pending; it re-enables on failure. The spinner only spins when motion is allowed. */}
      <Button type="submit" disabled={pending} aria-busy={pending}>
        {pending ? (
          <Loader2 aria-hidden="true" className="size-4 motion-safe:animate-spin" />
        ) : null}
        Subscribe
      </Button>
    </form>
  );
}
```
