# Form with validation

> For AI tools: a recipe, a whole screen built the way the system means its components to be put together. Adapt it to the job: keep what Keep lists, and change the data, the words and the calls.

A sign-up form: the browser's checks with the system's messages, an optional field, an error the server returns, busy while it sends, and what replaces it when it's done.

Also called: sign-up form, registration form, login form, sign-in form, create account, onboarding form, contact form. Use it to: collect details and check them before sending; show an error the server returns on its field; replace a form with what happens next.

## Uses

- Button (`@/components/ui/button`, guide `button.md`).
- Field (`@/components/ui/field`, guide `field.md`).
- Input (`@/components/ui/input`, guide `input.md`).
- Toast (`@/components/ui/toast`, guide `toast.md`).
- Until Checkbox exists (it's planned): a native <input type="checkbox"> inside its <label>, in text-body-md; the rule check allows it.

## Keep

- The checks are the browser's (required, type, minLength), each with its own FieldError by match; the Field shows the right one, after the person leaves the field, then live.
- Optional fields say so in the label; required ones aren't marked.
- An error the server returns lands on its field (invalid, and a FieldError with no match) and clears as the person types.
- The submit Button is the page's one primary, busy (loading) while it sends; a failed request is a toast, and the form keeps what was typed.
- When it's done, what replaces the form takes focus, so the change is read out.
- One column, max-w-form, labels above their fields, gap-group between fields.

## Code

```tsx
"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

/* ---------- Your call goes here ---------- */

/** Creates the account; says "taken" when the email already has one. Here it waits and pretends. */
async function createAccount(data: FormData): Promise<"created" | "taken"> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  return data.get("email") === "taken@example.com" ? "taken" : "created";
}

/* ---------- The page ---------- */

export function SignUpForm() {
  const [sending, setSending] = useState(false);
  const [taken, setTaken] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const done = useRef<HTMLHeadingElement>(null);
  // Focus moves to what replaced the form once it's drawn, so the change is read out.
  useEffect(() => {
    if (sentTo) done.current?.focus();
  }, [sentTo]);

  if (sentTo) {
    return (
      <div className="mx-auto flex w-full max-w-form flex-col gap-related px-gutter py-section">
        <h1 ref={done} tabIndex={-1} className="text-title-sm text-fg-default outline-none">
          Check your email
        </h1>
        <p className="text-body-md text-fg-secondary">We sent a link to {sentTo}. Open it to finish setting up your account.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-form flex-col gap-section px-gutter py-section">
      <header className="flex flex-col gap-related">
        <h1 className="text-title-sm text-fg-default">Create your account</h1>
        <p className="text-body-md text-fg-secondary">It takes a minute. You can change all of it later.</p>
      </header>
      <form
        className="flex flex-col gap-group"
        onSubmit={async (event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setSending(true);
          try {
            const result = await createAccount(data);
            setTaken(result === "taken");
            if (result === "created") setSentTo(String(data.get("email")));
          } catch {
            toast.error("Your account wasn't created", { description: "Check your connection, then try again." });
          } finally {
            setSending(false);
          }
        }}
      >
        <Field name="name">
          <FieldLabel>Name</FieldLabel>
          <Input name="name" required autoComplete="name" />
          <FieldError match="valueMissing">Enter your name.</FieldError>
        </Field>
        <Field name="email" invalid={taken}>
          <FieldLabel>Email</FieldLabel>
          <Input name="email" type="email" required autoComplete="email" onChange={() => setTaken(false)} />
          <FieldError match="valueMissing">Enter your email address.</FieldError>
          <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
          <FieldError>That email already has an account. Sign in instead.</FieldError>
        </Field>
        <Field name="password">
          <FieldLabel>Password</FieldLabel>
          <FieldDescription>At least 12 characters. A few words strung together work well.</FieldDescription>
          <Input name="password" type="password" required minLength={12} autoComplete="new-password" />
          <FieldError match="valueMissing">Choose a password.</FieldError>
          <FieldError match="tooShort">Use at least 12 characters.</FieldError>
        </Field>
        <Field name="company">
          <FieldLabel optional>Company</FieldLabel>
          <Input name="company" autoComplete="organization" />
        </Field>
        {/* Checkbox is planned: until then, the native one inside its label. */}
        <label className="flex items-start gap-related text-body-md text-fg-default">
          <input type="checkbox" name="updates" className="mt-1" />
          Send me product news, about once a month
        </label>
        <Button type="submit" variant="primary" loading={sending} className="self-start">
          Create account
        </Button>
      </form>
    </div>
  );
}
```
