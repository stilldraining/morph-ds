```tsx
"use client";

import { useId, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

// Decided: the Button's API is unknown here, so busy is shown with standard props only (disabled + aria-busy + a spinner and "Subscribing…" label), not a guessed `loading` prop.
// Decided: token class names follow the common shadcn-style semantic set (border-input, bg-background, text-foreground, ring-ring, text-muted-foreground, text-destructive).
// Decided: a failure shows a short inline error message (announced via role="alert"); success clears the field.

export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const { onSubscribe } = props;
  const id = useId();
  const inputId = `${id}-email`;
  const errorId = `${id}-error`;

  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return; // Decided: ignore repeat submits (e.g. Enter in the field) while one is in flight.
    setPending(true);
    setError(null);
    try {
      await onSubscribe(email.trim());
      setEmail("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setPending(false); // The button is usable again after a failure (and after success).
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate={false} className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-foreground">
        Email
      </label>
      <div className="flex gap-2">
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          // Decided: the field stays editable while pending so focus and text are never lost.
          className={cn(
            "h-9 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground",
            "placeholder:text-muted-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "aria-invalid:border-destructive",
          )}
        />
        <Button type="submit" disabled={pending} aria-busy={pending || undefined}>
          {pending ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
              Subscribing…
            </>
          ) : (
            "Subscribe"
          )}
        </Button>
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </form>
  );
}
```
