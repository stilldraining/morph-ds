"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Values = { name: string; email: string; password: string; company: string };
type Errors = Partial<Record<"name" | "email" | "password", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 12;

/** The message for each invalid field, or nothing when every required field is valid. */
function validate({ name, email, password }: Values): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL.test(email.trim())) errors.email = "Enter an email address like name@example.com.";
  if (!password) errors.password = "Create a password.";
  else if (password.length < MIN_PASSWORD) errors.password = "Use at least 12 characters.";
  return errors;
}

/** Sign-up with name, email, password and an optional company. Errors show after the first submit, then update as you type. */
export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const { onSubmit } = props;
  const [values, setValues] = React.useState<Values>({ name: "", email: "", password: "", company: "" });
  const [attempted, setAttempted] = React.useState(false);
  const errors = attempted ? validate(values) : {};
  const id = React.useId();

  const set = (key: keyof Values) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    if (Object.keys(validate(values)).length > 0) return;
    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      company: values.company.trim(),
    });
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-group">
      <Field name="name" invalid={Boolean(errors.name)}>
        <FieldLabel>Name</FieldLabel>
        <Input
          name="name"
          autoComplete="name"
          required
          aria-label="Name"
          aria-invalid={Boolean(errors.name) || undefined}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
          value={values.name}
          onChange={set("name")}
        />
        {errors.name ? <FieldError match="valueMissing">{errors.name}</FieldError> : null}
      </Field>

      <Field name="email" invalid={Boolean(errors.email)}>
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We&apos;ll send your receipts here.</FieldDescription>
        <Input
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-label="Email"
          aria-invalid={Boolean(errors.email) || undefined}
          aria-describedby={`${id}-email-hint${errors.email ? ` ${id}-email-error` : ""}`}
          value={values.email}
          onChange={set("email")}
        />
        {errors.email ? (
          <FieldError match={errors.email === "Enter your email address." ? "valueMissing" : "typeMismatch"}>{errors.email}</FieldError>
        ) : null}
      </Field>

      <Field name="password" invalid={Boolean(errors.password)}>
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least 12 characters.</FieldDescription>
        <Input
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD}
          aria-label="Password"
          aria-invalid={Boolean(errors.password) || undefined}
          aria-describedby={`${id}-password-hint${errors.password ? ` ${id}-password-error` : ""}`}
          value={values.password}
          onChange={set("password")}
        />
        {errors.password ? (
          <FieldError match={errors.password === "Create a password." ? "valueMissing" : "tooShort"}>{errors.password}</FieldError>
        ) : null}
      </Field>

      <Field name="company">
        <FieldLabel optional>Company</FieldLabel>
        <Input
          name="company"
          autoComplete="organization"
          aria-label="Company (optional)"
          value={values.company}
          onChange={set("company")}
        />
      </Field>

      <Button type="submit" variant="primary" size="lg" fullWidth>
        Create account
      </Button>
    </form>
  );
}
