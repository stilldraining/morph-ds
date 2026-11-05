"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type SignUpValues = { name: string; email: string; password: string; company: string };

export function SignUpForm(props: { onSubmit: (values: SignUpValues) => void }) {
  const [values, setValues] = React.useState<SignUpValues>({ name: "", email: "", password: "", company: "" });

  function update(key: keyof SignUpValues) {
    return (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [key]: value }));
    };
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // The fields check themselves; only a form that passes them all is sent.
    if (!event.currentTarget.checkValidity()) return;
    props.onSubmit(values);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-group">
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input name="name" autoComplete="name" required value={values.name} onChange={update("name")} />
        <FieldError match="valueMissing">Enter your name.</FieldError>
      </Field>

      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We'll send your receipts here.</FieldDescription>
        <Input name="email" type="email" autoComplete="email" required value={values.email} onChange={update("email")} />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
      </Field>

      <Field name="password">
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least 12 characters.</FieldDescription>
        <Input
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={12}
          value={values.password}
          onChange={update("password")}
        />
        <FieldError match="valueMissing">Create a password.</FieldError>
        <FieldError match="tooShort">Use at least 12 characters.</FieldError>
      </Field>

      <Field name="company">
        <FieldLabel optional>Company</FieldLabel>
        <Input name="company" autoComplete="organization" value={values.company} onChange={update("company")} />
      </Field>

      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
