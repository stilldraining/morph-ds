"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

type SignUpValues = { name: string; email: string; password: string; company: string };

export function SignUpForm(props: { onSubmit: (values: SignUpValues) => void }) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    // Fires each invalid field's "invalid" event, so every field shows its message.
    if (!form.checkValidity()) {
      form.querySelector<HTMLInputElement>(":invalid")?.focus();
      return;
    }
    const data = new FormData(form);
    const value = (key: keyof SignUpValues) => String(data.get(key) ?? "");
    if (value("password").length < 12) return;
    props.onSubmit({ name: value("name"), email: value("email"), password: value("password"), company: value("company") });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <TextField label="Name" name="name" autoComplete="name" required errors={{ valueMissing: "Enter your name." }} />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        hint="We'll send your receipts here."
        required
        errors={{ valueMissing: "Enter your email address.", typeMismatch: "Enter an email address like name@example.com." }}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        hint="At least 12 characters."
        required
        minLength={12}
        errors={{ valueMissing: "Create a password.", tooShort: "Use at least 12 characters." }}
        // Browsers only check minLength on typed edits, so pasted or autofilled values are checked here too.
        validate={(value) => (value.length > 0 && value.length < 12 ? "Use at least 12 characters." : null)}
      />
      <TextField label="Company" name="company" autoComplete="organization" optional />
      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
