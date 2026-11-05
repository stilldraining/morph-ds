"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export type SignUpValues = { name: string; email: string; password: string; company: string };

/** Name, email, password and an optional company. Calls onSubmit only once every field passes its checks. */
export function SignUpForm(props: { onSubmit: (values: SignUpValues) => void }) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    // Fires each invalid field's "invalid" event, so its TextField shows its message.
    if (!form.checkValidity()) {
      form.querySelector<HTMLInputElement>(":invalid")?.focus();
      return;
    }
    const data = new FormData(form);
    const value = (key: keyof SignUpValues) => String(data.get(key) ?? "");
    props.onSubmit({ name: value("name").trim(), email: value("email").trim(), password: value("password"), company: value("company").trim() });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-group">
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
      />
      <TextField label="Company" name="company" autoComplete="organization" optional />
      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
