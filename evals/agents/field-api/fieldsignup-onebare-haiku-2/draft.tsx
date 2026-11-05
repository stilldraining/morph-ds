"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

type SignUpValues = { name: string; email: string; password: string; company: string };
type SignUpField = keyof SignUpValues;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 12;

function validate(values: SignUpValues): Partial<Record<SignUpField, string>> {
  const errors: Partial<Record<SignUpField, string>> = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter an email address like name@example.com.";
  if (!values.password) errors.password = "Create a password.";
  else if (values.password.length < MIN_PASSWORD_LENGTH) errors.password = "Use at least 12 characters.";
  return errors;
}

export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const { onSubmit } = props;
  const [values, setValues] = React.useState<SignUpValues>({ name: "", email: "", password: "", company: "" });
  const [errors, setErrors] = React.useState<Partial<Record<SignUpField, string>>>({});
  const [submitted, setSubmitted] = React.useState(false);

  function change(field: SignUpField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    // After a failed submit, the errors re-check as the user types, so each one clears once fixed.
    if (submitted) setErrors(validate(next));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      company: values.company.trim(),
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <TextField
        label="Name"
        name="name"
        autoComplete="name"
        value={values.name}
        onChange={(event) => change("name", event.target.value)}
        error={errors.name}
        aria-invalid={errors.name ? true : undefined}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        hint="We'll send your receipts here."
        value={values.email}
        onChange={(event) => change("email", event.target.value)}
        error={errors.email}
        aria-invalid={errors.email ? true : undefined}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        hint="At least 12 characters."
        value={values.password}
        onChange={(event) => change("password", event.target.value)}
        error={errors.password}
        aria-invalid={errors.password ? true : undefined}
      />
      <TextField
        label="Company"
        name="company"
        autoComplete="organization"
        optional
        value={values.company}
        onChange={(event) => change("company", event.target.value)}
      />
      <Button type="submit" variant="primary" fullWidth>
        Create account
      </Button>
    </form>
  );
}
