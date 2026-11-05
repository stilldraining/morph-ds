"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    // Fires "invalid" on each failing field, so the fields show their errors.
    if (!form.checkValidity()) return;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "");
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
        required
        hint="We'll send your receipts here."
        errors={{ valueMissing: "Enter your email address.", typeMismatch: "Enter an email address like name@example.com." }}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={12}
        hint="At least 12 characters."
        errors={{ valueMissing: "Create a password.", tooShort: "Use at least 12 characters." }}
      />
      <TextField label="Company" name="company" autoComplete="organization" optional />
      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
