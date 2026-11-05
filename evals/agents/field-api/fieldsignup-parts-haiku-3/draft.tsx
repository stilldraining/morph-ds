"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function SignUpForm(props: { onSubmit: (values: { name: string; email: string; password: string; company: string }) => void }) {
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        // The browser has checked every field by now: this runs only when all of them pass.
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        props.onSubmit({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          password: String(data.get("password") ?? ""),
          company: String(data.get("company") ?? ""),
        });
      }}
    >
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
      <Button type="submit" variant="primary" className="self-start">
        Create account
      </Button>
    </form>
  );
}
