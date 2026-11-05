"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

type SignUpValues = { name: string; email: string; password: string; company: string };

type SignUpErrors = Partial<Record<keyof SignUpValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 12;

/** The message for each field that fails, or no entry for a field that passes. */
function validate(values: SignUpValues): SignUpErrors {
  const errors: SignUpErrors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter an email address like name@example.com.";
  if (!values.password) errors.password = "Create a password.";
  else if (values.password.length < MIN_PASSWORD_LENGTH) errors.password = "Use at least 12 characters.";
  return errors;
}

/** Sign-up form: name, email, password and an optional company. Calls onSubmit once every required field passes. */
export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const { onSubmit } = props;
  const [values, setValues] = React.useState<SignUpValues>({ name: "", email: "", password: "", company: "" });
  const [errors, setErrors] = React.useState<SignUpErrors>({});
  // Errors show after the first submit; from then on each field re-checks as it changes.
  const [submitted, setSubmitted] = React.useState(false);

  function update(field: keyof SignUpValues, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitted) setErrors(validate(next));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({ name: values.name.trim(), email: values.email.trim(), password: values.password, company: values.company.trim() });
  }

  return (
    // noValidate: the custom messages above replace the browser's own bubbles.
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-group">
      <TextField
        label="Name"
        name="name"
        autoComplete="name"
        value={values.name}
        onChange={(event) => update("name", event.target.value)}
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
        onChange={(event) => update("email", event.target.value)}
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
        onChange={(event) => update("password", event.target.value)}
        error={errors.password}
        aria-invalid={errors.password ? true : undefined}
      />
      <TextField
        label="Company"
        name="company"
        autoComplete="organization"
        optional
        value={values.company}
        onChange={(event) => update("company", event.target.value)}
      />
      <Button type="submit" variant="primary" fullWidth>
        Create account
      </Button>
    </form>
  );
}
