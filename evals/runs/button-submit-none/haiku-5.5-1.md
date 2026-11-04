```tsx
"use client";

import { useId, useState, type FormEvent } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button"; // Decision: assumes the system's Button takes `disabled` and passes props through.
import { cn } from "@/lib/cn";

// Decision: the input's classes assume shadcn-style token names (border-input, bg-background, text-foreground, ring, muted-foreground); check them against app/globals.css.
// Decision: a failed subscribe keeps the typed email and shows no message, since the task asks for none.
// Decision: on success the email also stays in the field, since the task says nothing about clearing it.
// Decision: the field and button are disabled while pending, so the form cannot be submitted twice.
export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    try {
      await props.onSubscribe(email);
    } catch {
      // The error is not shown; finally below makes the button usable again.
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        Email
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          disabled={pending}
          onChange={(event) => setEmail(event.target.value)}
          className={cn(
            "h-9 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs",
            "placeholder:text-muted-foreground",
            "outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50",
            "disabled:cursor-not-allowed disabled:opacity-50",
          )}
        />
        <Button type="submit" disabled={pending} aria-busy={pending}>
          {pending && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
          Subscribe
        </Button>
      </div>
    </form>
  );
}
```
