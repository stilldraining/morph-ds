"use client";

import { type ChangeEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Values = { email: string; password: string; name: string };

const STAGES = ["Account", "Profile", "Review"];

export function SignupWizard({ onSubmit }: { onSubmit: (values: { email: string; password: string; name: string }) => void }) {
  const [stage, setStage] = useState(0);
  const [values, setValues] = useState<Values>({ email: "", password: "", name: "" });
  const last = stage === STAGES.length - 1;

  function update(key: keyof Values) {
    return (event: ChangeEvent<HTMLInputElement>) =>setValues((current) => ({ ...current, [key]: event.target.value }));
  }

  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
        if (last) onSubmit(values);
        else setStage(stage + 1);
      }}
    >
      <p className="text-body-sm text-fg-secondary">
        Step {stage + 1} of {STAGES.length}: {STAGES[stage]}
      </p>

      {stage === 0 && (
        <>
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" required autoComplete="email" value={values.email} onChange={update("email")} />
            <FieldError match="valueMissing">Enter your email address.</FieldError>
            <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
          </Field>
          <Field name="password">
            <FieldLabel>Password</FieldLabel>
            <Input type="password" required minLength={8} autoComplete="new-password" value={values.password} onChange={update("password")} />
            <FieldError match="valueMissing">Enter a password.</FieldError>
            <FieldError match="tooShort">Use at least 8 characters.</FieldError>
          </Field>
        </>
      )}

      {stage === 1 && (
        <Field name="name">
          <FieldLabel>Full name</FieldLabel>
          <Input required autoComplete="name" value={values.name} onChange={update("name")} />
          <FieldError match="valueMissing">Enter your full name.</FieldError>
        </Field>
      )}

      {last && (
        <Card>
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
        </Card>
      )}

      <div className="flex items-center gap-related">
        {stage > 0 && (
          <Button type="button" variant="ghost" onClick={() => setStage(stage - 1)}>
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
