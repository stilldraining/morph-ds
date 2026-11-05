"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "");
    props.onSubmit({ name: get("name"), email: get("email"), password: get("password"), company: get("company") });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input name="name" required autoComplete="name" />
        <FieldError match="valueMissing">Enter your name.</FieldError>
      </Field>

      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We'll send your receipts here.</FieldDescription>
        <Input name="email" type="email" required autoComplete="email" />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
      </Field>

      <Field name="password">
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least 12 characters.</FieldDescription>
        <Input name="password" type="password" required minLength={12} autoComplete="new-password" />
        <FieldError match="valueMissing">Create a password.</FieldError>
        <FieldError match="tooShort">Use at least 12 characters.</FieldError>
      </Field>

      <Field name="company">
        <FieldLabel optional>Company</FieldLabel>
        <Input name="company" autoComplete="organization" />
      </Field>

      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
