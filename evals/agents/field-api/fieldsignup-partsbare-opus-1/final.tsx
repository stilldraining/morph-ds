"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type SignUpValues = { name: string; email: string; password: string; company: string };

export function SignUpForm(props: { onSubmit: (values: SignUpValues) => void }) {
  const [values, setValues] = React.useState<SignUpValues>({ name: "", email: "", password: "", company: "" });
  const set = (key: keyof SignUpValues) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // The fields show their own errors; only a form that passes every check is sent.
    if (!event.currentTarget.checkValidity()) return;
    props.onSubmit(values);
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-group">
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input required autoComplete="name" value={values.name} onChange={set("name")} />
        <FieldError match="valueMissing">Enter your name.</FieldError>
      </Field>

      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We'll send your receipts here.</FieldDescription>
        <Input type="email" required autoComplete="email" value={values.email} onChange={set("email")} />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
      </Field>

      <Field name="password">
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least 12 characters.</FieldDescription>
        <Input type="password" required minLength={12} autoComplete="new-password" value={values.password} onChange={set("password")} />
        <FieldError match="valueMissing">Create a password.</FieldError>
        <FieldError match="tooShort">Use at least 12 characters.</FieldError>
      </Field>

      <Field name="company">
        <FieldLabel optional>Company</FieldLabel>
        <Input autoComplete="organization" value={values.company} onChange={set("company")} />
      </Field>

      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
