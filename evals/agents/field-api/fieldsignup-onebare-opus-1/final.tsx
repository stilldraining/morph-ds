"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

type SignUpValues = { name: string; email: string; password: string; company: string };

/** Name, email, password and an optional company. The fields check themselves; a valid form calls onSubmit. */
export function SignUpForm(props: { onSubmit: (values: SignUpValues) => void }) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) return;
    const data = new FormData(form);
    props.onSubmit({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
      company: String(data.get("company") ?? ""),
    });
  }

  return (
    <form className="flex flex-col gap-group" onSubmit={handleSubmit}>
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
      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
