"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel, type ValidityKey } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export type SignUpValues = { name: string; email: string; password: string; company: string };

type FieldKey = "name" | "email" | "password";
type Problem = { match: ValidityKey; message: string };

const MIN_PASSWORD_LENGTH = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkName(value: string): Problem | null {
  return value.trim() === "" ? { match: "valueMissing", message: "Enter your name." } : null;
}

function checkEmail(value: string): Problem | null {
  const email = value.trim();
  if (email === "") return { match: "valueMissing", message: "Enter your email address." };
  if (!EMAIL_PATTERN.test(email)) return { match: "typeMismatch", message: "Enter an email address like name@example.com." };
  return null;
}

function checkPassword(value: string): Problem | null {
  if (value === "") return { match: "valueMissing", message: "Create a password." };
  if (value.length < MIN_PASSWORD_LENGTH) return { match: "tooShort", message: "Use at least 12 characters." };
  return null;
}

/**
 * The sign-up form. Checks each field on submit, then as the user edits a field they've
 * left. Calls onSubmit with the trimmed name, email and company, and the password as typed.
 */
export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const { onSubmit } = props;
  const id = React.useId();
  const [values, setValues] = React.useState<SignUpValues>({ name: "", email: "", password: "", company: "" });
  const [touched, setTouched] = React.useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitted, setSubmitted] = React.useState(false);

  const problems: Record<FieldKey, Problem | null> = {
    name: checkName(values.name),
    email: checkEmail(values.email),
    password: checkPassword(values.password),
  };
  // A field's error shows once it has been left or the form has been submitted.
  const shown = (key: FieldKey) => (submitted || touched[key]) && problems[key] ? problems[key] : null;
  const nameError = shown("name");
  const emailError = shown("email");
  const passwordError = shown("password");

  const update = (key: keyof SignUpValues) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
  };
  const touch = (key: FieldKey) => () => setTouched((current) => ({ ...current, [key]: true }));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (problems.name || problems.email || problems.password) return;
    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      company: values.company.trim(),
    });
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-group">
      <Field name="name" invalid={Boolean(nameError)}>
        <FieldLabel>Name</FieldLabel>
        <Input
          name="name"
          autoComplete="name"
          required
          aria-invalid={Boolean(nameError) || undefined}
          aria-describedby={nameError ? `${id}-name-error` : undefined}
          value={values.name}
          onChange={update("name")}
          onBlur={touch("name")}
        />
        {nameError ? <FieldError match={nameError.match}><span id={`${id}-name-error`}>{nameError.message}</span></FieldError> : null}
      </Field>

      <Field name="email" invalid={Boolean(emailError)}>
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We&apos;ll send your receipts here.</FieldDescription>
        <Input
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(emailError) || undefined}
          aria-describedby={emailError ? `${id}-email-hint ${id}-email-error` : `${id}-email-hint`}
          value={values.email}
          onChange={update("email")}
          onBlur={touch("email")}
        />
        {emailError ? <FieldError match={emailError.match}><span id={`${id}-email-error`}>{emailError.message}</span></FieldError> : null}
      </Field>

      <Field name="password" invalid={Boolean(passwordError)}>
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least 12 characters.</FieldDescription>
        <Input
          name="password"
          type="password"
          autoComplete="new-password"
          required
          aria-invalid={Boolean(passwordError) || undefined}
          aria-describedby={passwordError ? `${id}-password-hint ${id}-password-error` : `${id}-password-hint`}
          value={values.password}
          onChange={update("password")}
          onBlur={touch("password")}
        />
        {passwordError ? <FieldError match={passwordError.match}><span id={`${id}-password-error`}>{passwordError.message}</span></FieldError> : null}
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
