"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export type SignUpValues = { name: string; email: string; password: string; company: string };

export function SignUpForm({ onSubmit }: { onSubmit: (values: SignUpValues) => void }) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: keyof SignUpValues) => String(data.get(key) ?? "");
    onSubmit({ name: read("name"), email: read("email"), password: read("password"), company: read("company") });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <TextField
        label="Name"
        name="name"
        autoComplete="name"
        required
        errors={{ valueMissing: "Enter your name." }}
        validate={(value) => (value.trim() ? null : "Enter your name.")}
      />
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
        errors={{ valueMissing: "Create a password.", tooShort: "Use at least 12 characters." }}
      />
      <TextField label="Company" name="company" autoComplete="organization" optional />
      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
