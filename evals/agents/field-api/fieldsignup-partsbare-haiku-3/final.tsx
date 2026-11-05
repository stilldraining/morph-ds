"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel, type ValidityKey } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Values = { name: string; email: string; password: string; company: string };
type Key = keyof Values;
type Problem = { match: ValidityKey; message: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 12;

/** The problem with each field that fails, if any. Blank name and email count as missing; company is optional. */
function check(values: Values): Partial<Record<Key, Problem>> {
  const problems: Partial<Record<Key, Problem>> = {};

  if (!values.name.trim()) {
    problems.name = { match: "valueMissing", message: "Enter your name." };
  }

  const email = values.email.trim();
  if (!email) {
    problems.email = { match: "valueMissing", message: "Enter your email address." };
  } else if (!EMAIL.test(email)) {
    problems.email = { match: "typeMismatch", message: "Enter an email address like name@example.com." };
  }

  if (!values.password) {
    problems.password = { match: "valueMissing", message: "Create a password." };
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    problems.password = { match: "tooShort", message: "Use at least 12 characters." };
  }

  return problems;
}

/** Sign-up form. Errors appear after the first submit and update as the user types. */
export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const { onSubmit } = props;
  const [values, setValues] = React.useState<Values>({ name: "", email: "", password: "", company: "" });
  const [attempted, setAttempted] = React.useState(false);

  const problems = check(values);
  const shown = attempted ? problems : {};

  function update(key: Key) {
    return (event: React.ChangeEvent<HTMLInputElement>) => setValues((current) => ({ ...current, [key]: event.target.value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    if (Object.keys(problems).length > 0) return;

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      company: values.company.trim(),
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-group">
      <Field name="name" invalid={Boolean(shown.name)}>
        <FieldLabel>Name</FieldLabel>
        <Input
          name="name"
          autoComplete="name"
          aria-label="Name"
          aria-invalid={Boolean(shown.name) || undefined}
          value={values.name}
          onChange={update("name")}
        />
        {shown.name ? <FieldError match={shown.name.match}>{shown.name.message}</FieldError> : null}
      </Field>

      <Field name="email" invalid={Boolean(shown.email)}>
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We&apos;ll send your receipts here.</FieldDescription>
        <Input
          name="email"
          type="email"
          autoComplete="email"
          aria-label="Email"
          aria-invalid={Boolean(shown.email) || undefined}
          value={values.email}
          onChange={update("email")}
        />
        {shown.email ? <FieldError match={shown.email.match}>{shown.email.message}</FieldError> : null}
      </Field>

      <Field name="password" invalid={Boolean(shown.password)}>
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least 12 characters.</FieldDescription>
        <Input
          name="password"
          type="password"
          autoComplete="new-password"
          aria-label="Password"
          aria-invalid={Boolean(shown.password) || undefined}
          value={values.password}
          onChange={update("password")}
        />
        {shown.password ? <FieldError match={shown.password.match}>{shown.password.message}</FieldError> : null}
      </Field>

      <Field name="company">
        <FieldLabel optional>Company</FieldLabel>
        <Input
          name="company"
          autoComplete="organization"
          aria-label="Company (optional)"
          value={values.company}
          onChange={update("company")}
        />
      </Field>

      <Button type="submit" variant="primary" fullWidth>
        Create account
      </Button>
    </form>
  );
}
