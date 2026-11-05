"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel, type ValidityKey } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export type SignUpValues = { name: string; email: string; password: string; company: string };

const MIN_PASSWORD_LENGTH = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<keyof SignUpValues, { match: ValidityKey; message: string }>>;

function validate(values: SignUpValues): Errors {
  const errors: Errors = {};
  const email = values.email.trim();
  if (!values.name.trim()) errors.name = { match: "valueMissing", message: "Enter your name." };
  if (!email) errors.email = { match: "valueMissing", message: "Enter your email address." };
  else if (!EMAIL_PATTERN.test(email)) errors.email = { match: "typeMismatch", message: "Enter an email address like name@example.com." };
  if (!values.password) errors.password = { match: "valueMissing", message: "Create a password." };
  else if (values.password.length < MIN_PASSWORD_LENGTH) errors.password = { match: "tooShort", message: "Use at least 12 characters." };
  return errors;
}

/** Name, email, password and an optional company, checked on submit. A valid form calls onSubmit with the values. */
export function SignUpForm({ onSubmit }: { onSubmit: (values: SignUpValues) => void }) {
  const [values, setValues] = React.useState<SignUpValues>({ name: "", email: "", password: "", company: "" });
  const [submitted, setSubmitted] = React.useState(false);
  // Errors appear after the first submit, then follow the fields as they change.
  const errors = submitted ? validate(values) : {};

  function change(key: keyof SignUpValues) {
    return (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [key]: value }));
    };
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(validate(values)).length > 0) return;
    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      company: values.company.trim(),
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-group">
      <Field invalid={!!errors.name}>
        <FieldLabel>Name</FieldLabel>
        <Input name="name" autoComplete="name" aria-label="Name" aria-invalid={!!errors.name} value={values.name} onChange={change("name")} />
        {errors.name && <FieldError match={errors.name.match}>{errors.name.message}</FieldError>}
      </Field>

      <Field invalid={!!errors.email}>
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We&apos;ll send your receipts here.</FieldDescription>
        <Input
          name="email"
          type="email"
          autoComplete="email"
          aria-label="Email"
          aria-invalid={!!errors.email}
          value={values.email}
          onChange={change("email")}
        />
        {errors.email && <FieldError match={errors.email.match}>{errors.email.message}</FieldError>}
      </Field>

      <Field invalid={!!errors.password}>
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least 12 characters.</FieldDescription>
        <Input
          name="password"
          type="password"
          autoComplete="new-password"
          aria-label="Password"
          aria-invalid={!!errors.password}
          value={values.password}
          onChange={change("password")}
        />
        {errors.password && <FieldError match={errors.password.match}>{errors.password.message}</FieldError>}
      </Field>

      <Field>
        <FieldLabel optional>Company</FieldLabel>
        <Input name="company" autoComplete="organization" aria-label="Company" value={values.company} onChange={change("company")} />
      </Field>

      <Button type="submit" variant="primary" fullWidth>
        Create account
      </Button>
    </form>
  );
}
