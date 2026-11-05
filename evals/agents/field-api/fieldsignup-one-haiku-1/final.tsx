"use client";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        props.onSubmit({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          password: String(data.get("password") ?? ""),
          company: String(data.get("company") ?? ""),
        });
      }}
    >
      <TextField label="Name" name="name" autoComplete="name" required errors={{ valueMissing: "Enter your name." }} />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        hint="We'll send your receipts here."
        required
        errors={{
          valueMissing: "Enter your email address.",
          typeMismatch: "Enter an email address like name@example.com.",
        }}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        hint="At least 12 characters."
        required
        minLength={12}
        errors={{
          valueMissing: "Create a password.",
          tooShort: "Use at least 12 characters.",
        }}
      />
      <TextField label="Company" name="company" autoComplete="organization" optional />
      <Button type="submit" variant="primary" className="self-start">
        Create account
      </Button>
    </form>
  );
}
