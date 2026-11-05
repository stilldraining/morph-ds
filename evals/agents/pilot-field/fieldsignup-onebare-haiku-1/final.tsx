"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

type Values = { name: string; email: string; password: string; company: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The messages for whatever is wrong. An empty object means the form is valid. */
function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter an email address like name@example.com.";
  if (!values.password) errors.password = "Create a password.";
  else if (values.password.length < 12) errors.password = "Use at least 12 characters.";
  return errors;
}

/**
 * Name, email, password and an optional company. Errors show after the first submit, then
 * update as the fields change. A valid submit calls onSubmit with the four values.
 */
export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const { onSubmit } = props;
  const [values, setValues] = React.useState<Values>({ name: "", email: "", password: "", company: "" });
  const [submitted, setSubmitted] = React.useState(false);
  const errors = validate(values);

  function change(key: keyof Values) {
    return (event: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setValues((current) => ({ ...current, [key]: value }));
    };
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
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
        error={submitted ? errors.name : undefined}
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
        error={submitted ? errors.email : undefined}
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
        error={submitted ? errors.password : undefined}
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
