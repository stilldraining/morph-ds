"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 12;

type Values = { name: string; email: string; password: string; company: string };
type Errors = Partial<Record<"name" | "email" | "password", string>>;

/** The message for each invalid field; an empty object when the form is valid. */
function check(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL.test(values.email.trim())) errors.email = "Enter an email address like name@example.com.";
  if (!values.password) errors.password = "Create a password.";
  else if (values.password.length < MIN_PASSWORD_LENGTH) errors.password = "Use at least 12 characters.";
  return errors;
}

/** Name, email, password and an optional company. Errors show after the first submit, then update as you type. */
export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const [values, setValues] = React.useState<Values>({ name: "", email: "", password: "", company: "" });
  const [submitted, setSubmitted] = React.useState(false);
  const errors = submitted ? check(values) : {};

  function update(field: keyof Values) {
    return (event: React.ChangeEvent<HTMLInputElement>) => setValues((current) => ({ ...current, [field]: event.target.value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(check(values)).length > 0) return;
    props.onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      company: values.company.trim(),
    });
  }

  return (
    // noValidate: the form's own messages replace the browser's bubbles.
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-section">
      <TextField
        label="Name"
        name="name"
        autoComplete="name"
        required
        value={values.name}
        onChange={update("name")}
        error={errors.name}
        aria-invalid={errors.name ? true : undefined}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        required
        hint="We'll send your receipts here."
        value={values.email}
        onChange={update("email")}
        error={errors.email}
        aria-invalid={errors.email ? true : undefined}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        hint="At least 12 characters."
        value={values.password}
        onChange={update("password")}
        error={errors.password}
        aria-invalid={errors.password ? true : undefined}
      />
      <TextField
        label="Company"
        name="company"
        autoComplete="organization"
        optional
        value={values.company}
        onChange={update("company")}
      />
      <Button type="submit" variant="primary" fullWidth>
        Create account
      </Button>
    </form>
  );
}
