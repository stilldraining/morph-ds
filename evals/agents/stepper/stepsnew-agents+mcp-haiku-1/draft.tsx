"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Values = { email: string; password: string; name: string };

const stages = ["Account", "Profile", "Review"] as const;

/**
 * Sign-up in three stages, one at a time: Account, Profile, then Review. Each stage's
 * fields are checked by the browser on Next; Create account passes every value to onSubmit.
 */
export function SignupWizard({ onSubmit }: { onSubmit: (values: Values) => void }) {
  const [stage, setStage] = React.useState(0);
  const [values, setValues] = React.useState<Values>({ email: "", password: "", name: "" });
  const last = stage === stages.length - 1;

  const update = (key: keyof Values) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  return (
    <form
      className="flex max-w-form flex-col gap-section"
      onSubmit={(event) => {
        event.preventDefault();
        if (last) onSubmit(values);
        else setStage((current) => current + 1);
      }}
    >
      <div className="flex flex-col gap-related">
        <p className="text-body-sm text-fg-secondary">
          Step {stage + 1} of {stages.length}: {stages[stage]}
        </p>
        <h2 className="text-heading-md text-fg-default">{stages[stage]}</h2>
      </div>

      {stage === 0 && (
        <div className="flex flex-col gap-group">
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" required autoComplete="email" value={values.email} onChange={update("email")} />
            <FieldError match="valueMissing">Enter your email address.</FieldError>
            <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
          </Field>
          <Field name="password">
            <FieldLabel>Password</FieldLabel>
            <FieldDescription>At least 8 characters.</FieldDescription>
            <Input type="password" required minLength={8} autoComplete="new-password" value={values.password} onChange={update("password")} />
            <FieldError match="valueMissing">Enter a password.</FieldError>
            <FieldError match="tooShort">Use at least 8 characters.</FieldError>
          </Field>
        </div>
      )}

      {stage === 1 && (
        <Field name="name">
          <FieldLabel>Full name</FieldLabel>
          <Input required autoComplete="name" value={values.name} onChange={update("name")} />
          <FieldError match="valueMissing">Enter your full name.</FieldError>
        </Field>
      )}

      {last && (
        <dl className="flex flex-col gap-group">
          <div className="flex flex-col gap-related">
            <dt className="text-label-md text-fg-secondary">Email</dt>
            <dd className="text-body-md text-fg-default">{values.email}</dd>
          </div>
          <div className="flex flex-col gap-related">
            <dt className="text-label-md text-fg-secondary">Password</dt>
            <dd className="text-body-md text-fg-default">{"•".repeat(values.password.length)}</dd>
          </div>
          <div className="flex flex-col gap-related">
            <dt className="text-label-md text-fg-secondary">Full name</dt>
            <dd className="text-body-md text-fg-default">{values.name}</dd>
          </div>
        </dl>
      )}

      <div className="flex gap-related">
        {stage > 0 && (
          <Button variant="ghost" onClick={() => setStage((current) => current - 1)}>
            Back
          </Button>
        )}
        <Button type="submit" variant="primary" className="ml-auto">
          {last ? "Create account" : "Next"}
        </Button>
      </div>
    </form>
  );
}
