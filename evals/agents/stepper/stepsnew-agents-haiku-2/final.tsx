"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Values = { email: string; password: string; name: string };

const stages = ["Account", "Profile", "Review"];

export function SignupWizard({ onSubmit }: { onSubmit: (values: Values) => void }) {
  const [stage, setStage] = useState(0);
  const [values, setValues] = useState<Values>({ email: "", password: "", name: "" });

  const update = (field: keyof Values) => (event: ChangeEvent<HTMLInputElement>) => setValues({ ...values, [field]: event.target.value });

  // The form's own checks run before this: each stage's fields must pass before Next or Create account reaches here.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (stage < stages.length - 1) setStage(stage + 1);
    else onSubmit(values);
  }

  return (
    <div className="flex max-w-form flex-col gap-section">
      <p className="text-body-sm text-fg-secondary">
        Step {stage + 1} of {stages.length}: {stages[stage]}
      </p>

      <form className="flex flex-col gap-group" onSubmit={handleSubmit}>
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

        {stage === 2 && (
          <Card className="flex flex-col gap-related">
            <div className="flex flex-col">
              <span className="text-label-md text-fg-secondary">Email</span>
              <span className="text-body-md text-fg-default">{values.email}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-label-md text-fg-secondary">Password</span>
              <span className="text-body-md text-fg-default">••••••••</span>
            </div>
            <div className="flex flex-col">
              <span className="text-label-md text-fg-secondary">Full name</span>
              <span className="text-body-md text-fg-default">{values.name}</span>
            </div>
          </Card>
        )}

        <div className="flex gap-related">
          {stage > 0 && (
            <Button variant="ghost" onClick={() => setStage(stage - 1)}>
              Back
            </Button>
          )}
          <Button type="submit" variant="primary" className="ml-auto">
            {stage === stages.length - 1 ? "Create account" : "Next"}
          </Button>
        </div>
      </form>
    </div>
  );
}
