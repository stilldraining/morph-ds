"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const stages = ["Account", "Profile", "Review"] as const;

export function SignupWizard({ onSubmit }: { onSubmit: (values: { email: string; password: string; name: string }) => void }) {
  const [stage, setStage] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const last = stage === stages.length - 1;

  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
        if (last) onSubmit({ email, password, name });
        else setStage(stage + 1);
      }}
    >
      <div className="flex flex-col gap-related">
        <p className="text-body-sm text-fg-secondary">
          Step {stage + 1} of {stages.length}
        </p>
        <h2 className="text-title-sm text-fg-default">{stages[stage]}</h2>
      </div>

      {stage === 0 && (
        <>
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
            <FieldError match="valueMissing">Enter your email address.</FieldError>
            <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
          </Field>
          <Field name="password">
            <FieldLabel>Password</FieldLabel>
            <Input type="password" required autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
            <FieldError match="valueMissing">Choose a password.</FieldError>
          </Field>
        </>
      )}

      {stage === 1 && (
        <Field name="name">
          <FieldLabel>Full name</FieldLabel>
          <Input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
          <FieldError match="valueMissing">Enter your full name.</FieldError>
        </Field>
      )}

      {last && (
        <dl className="flex flex-col gap-group">
          <div className="flex flex-col">
            <dt className="text-label-md text-fg-secondary">Email</dt>
            <dd className="text-body-md text-fg-default">{email}</dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-label-md text-fg-secondary">Password</dt>
            <dd className="text-body-md text-fg-default">{"•".repeat(password.length)}</dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-label-md text-fg-secondary">Full name</dt>
            <dd className="text-body-md text-fg-default">{name}</dd>
          </div>
        </dl>
      )}

      <div className="flex justify-end gap-related">
        {stage > 0 && (
          <Button variant="ghost" onClick={() => setStage(stage - 1)}>
            Back
          </Button>
        )}
        <Button type="submit" variant="primary">
          {last ? "Create account" : "Next"}
        </Button>
      </div>
    </form>
  );
}
