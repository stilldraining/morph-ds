"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export type SignUpValues = { name: string; email: string; password: string; company: string };

/** A sign-up form: name, email and a password of at least 12 characters, with an optional company. */
export function SignUpForm({ onSubmit }: { onSubmit: (values: SignUpValues) => void }) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) return;
    const data = new FormData(form);
    const value = (key: keyof SignUpValues) => String(data.get(key) ?? "");
    onSubmit({ name: value("name"), email: value("email"), password: value("password"), company: value("company") });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field name="name" validate={(value) => (value.trim() === "" ? "Enter your name." : null)}>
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
