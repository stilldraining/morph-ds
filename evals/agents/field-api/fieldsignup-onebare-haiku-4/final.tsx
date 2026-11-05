"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

type SignUpValues = { name: string; email: string; password: string; company: string };

type SignUpErrors = Partial<Record<keyof SignUpValues, string>>;

const MIN_PASSWORD_LENGTH = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

/** Sign-up form. Errors show after the first submit, then update as each field changes. */
export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const { onSubmit } = props;
  const [values, setValues] = React.useState<SignUpValues>({ name: "", email: "", password: "", company: "" });
  const [errors, setErrors] = React.useState<SignUpErrors>({});
  const [submitted, setSubmitted] = React.useState(false);

  function change(field: keyof SignUpValues) {
    return (event: React.ChangeEvent<HTMLInputElement>) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      if (submitted) setErrors(validate(next));
    };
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
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-group">
      <TextField
        label="Name"
        name="name"
        autoComplete="name"
        required
        value={values.name}
        onChange={change("name")}
        error={errors.name}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        hint="We'll send your receipts here."
        value={values.email}
        onChange={change("email")}
        error={errors.email}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        hint="At least 12 characters."
        value={values.password}
        onChange={change("password")}
        error={errors.password}
      />
      <TextField
        label="Company"
        name="company"
        autoComplete="organization"
        optional
        value={values.company}
        onChange={change("company")}
      />
      <Button type="submit" variant="primary" fullWidth>
        Create account
      </Button>
    </form>
  );
}
