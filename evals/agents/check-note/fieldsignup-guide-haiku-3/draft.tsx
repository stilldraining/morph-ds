"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const MIN_PASSWORD_LENGTH = 12;

export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  const [values, setValues] = React.useState({ name: "", email: "", password: "", company: "" });

  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        // The browser's own checks run before this; a form that fails them never gets here.
        event.preventDefault();
        props.onSubmit(values);
      }}
    >
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input required autoComplete="name" value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} />
        <FieldError match="valueMissing">Enter your name.</FieldError>
      </Field>

      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <FieldDescription>We&apos;ll send your receipts here.</FieldDescription>
        <Input
          type="email"
          required
          autoComplete="email"
          value={values.email}
          onChange={(event) => setValues({ ...values, email: event.target.value })}
        />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
      </Field>

      <Field name="password">
        <FieldLabel>Password</FieldLabel>
        <FieldDescription>At least {MIN_PASSWORD_LENGTH} characters.</FieldDescription>
        <Input
          type="password"
          required
          minLength={MIN_PASSWORD_LENGTH}
          autoComplete="new-password"
          value={values.password}
          onChange={(event) => setValues({ ...values, password: event.target.value })}
        />
        <FieldError match="valueMissing">Create a password.</FieldError>
        <FieldError match="tooShort">Use at least {MIN_PASSWORD_LENGTH} characters.</FieldError>
      </Field>

      <Field name="company">
        <FieldLabel optional>Company</FieldLabel>
        <Input autoComplete="organization" value={values.company} onChange={(event) => setValues({ ...values, company: event.target.value })} />
      </Field>

      <Button type="submit" variant="primary" className="self-start">
        Create account
      </Button>
    </form>
  );
}
