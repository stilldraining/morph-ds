"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

type Values = { name: string; email: string; password: string; company: string };
type Errors = Partial<Record<keyof Values, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(field: keyof Values, value: string): string | undefined {
  switch (field) {
    case "name":
      return value.trim() ? undefined : "Enter your name.";
    case "email":
      if (!value.trim()) return "Enter your email address.";
      return emailPattern.test(value.trim()) ? undefined : "Enter an email address like name@example.com.";
    case "password":
      if (!value) return "Create a password.";
      return value.length >= 12 ? undefined : "Use at least 12 characters.";
    default:
      return undefined;
  }
}

export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const [values, setValues] = React.useState<Values>({ name: "", email: "", password: "", company: "" });
  const [errors, setErrors] = React.useState<Errors>({});
  // Fields that have been checked once (left, or submitted) are re-checked as they change.
  const [checked, setChecked] = React.useState<Partial<Record<keyof Values, boolean>>>({});

  function validateField(field: keyof Values, value: string) {
    setChecked((c) => ({ ...c, [field]: true }));
    setErrors((e) => ({ ...e, [field]: check(field, value) }));
  }

  function bind(field: keyof Values) {
    return {
      name: field,
      value: values[field],
      error: errors[field],
      "aria-invalid": errors[field] ? true : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setValues((v) => ({ ...v, [field]: value }));
        if (checked[field]) setErrors((e) => ({ ...e, [field]: check(field, value) }));
      },
      onBlur: (event: React.FocusEvent<HTMLInputElement>) => validateField(field, event.target.value),
    };
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {
      name: check("name", values.name),
      email: check("email", values.email),
      password: check("password", values.password),
    };
    setErrors(next);
    setChecked({ name: true, email: true, password: true });
    if (next.name || next.email || next.password) {
      const first = (["name", "email", "password"] as const).find((f) => next[f]);
      event.currentTarget.elements.namedItem(first!)?.dispatchEvent(new Event("focus"));
      (event.currentTarget.elements.namedItem(first!) as HTMLInputElement | null)?.focus();
      return;
    }
    props.onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      company: values.company.trim(),
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <TextField label="Name" autoComplete="name" {...bind("name")} />
      <TextField label="Email" type="email" autoComplete="email" hint="We'll send your receipts here." {...bind("email")} />
      <TextField label="Password" type="password" autoComplete="new-password" hint="At least 12 characters." {...bind("password")} />
      <TextField label="Company" optional autoComplete="organization" {...bind("company")} />
      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
