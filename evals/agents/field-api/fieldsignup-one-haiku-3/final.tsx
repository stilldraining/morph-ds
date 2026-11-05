"use client";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const { onSubmit } = props;
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        onSubmit({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          password: String(data.get("password") ?? ""),
          company: String(data.get("company") ?? ""),
        });
      }}
    >
      <TextField
        label="Name"
        name="name"
        required
        autoComplete="name"
        errors={{ valueMissing: "Enter your name." }}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
        hint="We'll send your receipts here."
        errors={{
          valueMissing: "Enter your email address.",
          typeMismatch: "Enter an email address like name@example.com.",
        }}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        required
        minLength={12}
        autoComplete="new-password"
        hint="At least 12 characters."
        errors={{
          valueMissing: "Create a password.",
          tooShort: "Use at least 12 characters.",
        }}
      />
      <TextField label="Company" name="company" optional autoComplete="organization" />
      <Button type="submit" variant="primary" className="self-start">
        Create account
      </Button>
    </form>
  );
}
