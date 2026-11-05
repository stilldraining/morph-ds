"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export type SignUpValues = { name: string; email: string; password: string; company: string };

/**
 * A sign-up form. The browser's own checks (required, type="email", minLength) run
 * through each Field, so submitting shows every error and focuses the first field that fails.
 */
export function SignUpForm({ onSubmit }: { onSubmit: (values: SignUpValues) => void }) {
  return (
    <form
      noValidate={false}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const text = (key: keyof SignUpValues) => String(data.get(key) ?? "");
        onSubmit({ name: text("name"), email: text("email"), password: text("password"), company: text("company") });
      }}
      className="flex w-full flex-col gap-group"
    >
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input required autoComplete="name" />
        <FieldError match="valueMissing">Enter your name.</FieldError>
      </Field>

      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We&apos;ll send your receipts here.</FieldDescription>
        <Input type="email" required autoComplete="email" />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
      </Field>

      <Field name="password">
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least 12 characters.</FieldDescription>
        <Input type="password" required minLength={12} autoComplete="new-password" />
        <FieldError match="valueMissing">Create a password.</FieldError>
        <FieldError match="tooShort">Use at least 12 characters.</FieldError>
      </Field>

      <Field name="company">
        <FieldLabel optional>Company</FieldLabel>
        <Input autoComplete="organization" />
      </Field>

      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
