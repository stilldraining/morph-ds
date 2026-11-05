"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel, type ValidityKey } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Values = { name: string; email: string; password: string; company: string };
type Checked = "name" | "email" | "password";
type Errors = Partial<Record<Checked, { match: ValidityKey; message: string }>>;

const MIN_PASSWORD_LENGTH = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The first failing check for each field, with the message to show. */
function validate({ name, email, password }: Values): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = { match: "valueMissing", message: "Enter your name." };
  if (!email.trim()) errors.email = { match: "valueMissing", message: "Enter your email address." };
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = { match: "typeMismatch", message: "Enter an email address like name@example.com." };
  if (!password) errors.password = { match: "valueMissing", message: "Create a password." };
  else if (password.length < MIN_PASSWORD_LENGTH) errors.password = { match: "tooShort", message: "Use at least 12 characters." };
  return errors;
}

/**
 * Sign-up form. Errors show only after the first submit, then update as the user types.
 * onSubmit gets the values with name, email and company trimmed.
 */
export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const { onSubmit } = props;
  const [values, setValues] = React.useState<Values>({ name: "", email: "", password: "", company: "" });
  const [submitted, setSubmitted] = React.useState(false);
  const errors: Errors = submitted ? validate(values) : {};

  function update(field: keyof Values) {
    return (event: React.ChangeEvent<HTMLInputElement>) => setValues((current) => ({ ...current, [field]: event.target.value }));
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
      <Field name="name" invalid={Boolean(errors.name)}>
        <FieldLabel>Name</FieldLabel>
        <Input name="name" autoComplete="name" value={values.name} onChange={update("name")} aria-invalid={Boolean(errors.name) || undefined} />
        {errors.name && <FieldError match={errors.name.match}>{errors.name.message}</FieldError>}
      </Field>

      <Field name="email" invalid={Boolean(errors.email)}>
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We'll send your receipts here.</FieldDescription>
        <Input
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update("email")}
          aria-invalid={Boolean(errors.email) || undefined}
        />
        {errors.email && <FieldError match={errors.email.match}>{errors.email.message}</FieldError>}
      </Field>

      <Field name="password" invalid={Boolean(errors.password)}>
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least 12 characters.</FieldDescription>
        <Input
          name="password"
          type="password"
          autoComplete="new-password"
          value={values.password}
          onChange={update("password")}
          aria-invalid={Boolean(errors.password) || undefined}
        />
        {errors.password && <FieldError match={errors.password.match}>{errors.password.message}</FieldError>}
      </Field>

      <Field name="company">
        <FieldLabel optional>Company</FieldLabel>
        <Input name="company" autoComplete="organization" value={values.company} onChange={update("company")} />
      </Field>

      <Button type="submit" variant="primary" fullWidth>
        Create account
      </Button>
    </form>
  );
}
