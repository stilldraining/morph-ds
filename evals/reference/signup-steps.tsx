"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const stages = ["Account", "Profile", "Review"];

export function SignupWizard(props: { onSubmit: (values: { email: string; password: string; name: string }) => void }) {
  const [stage, setStage] = React.useState(0);
  const [values, setValues] = React.useState({ email: "", password: "", name: "" });
  const set = (key: keyof typeof values) => (event: React.ChangeEvent<HTMLInputElement>) => setValues({ ...values, [key]: event.target.value });
  return (
    <div className="flex max-w-form flex-col gap-group">
      <div className="flex flex-col gap-1">
        <p className="text-body-sm text-fg-secondary">
          Step {stage + 1} of {stages.length}
        </p>
        <h2 className="text-heading-md text-fg-default">{stages[stage]}</h2>
      </div>
      {stage === 0 && (
        <>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" value={values.email} onChange={set("email")} required />
          </Field>
          <Field>
            <FieldLabel>Password</FieldLabel>
            <Input type="password" value={values.password} onChange={set("password")} required />
          </Field>
        </>
      )}
      {stage === 1 && (
        <Field>
          <FieldLabel>Full name</FieldLabel>
          <Input value={values.name} onChange={set("name")} required />
        </Field>
      )}
      {stage === 2 && (
        <dl className="flex flex-col gap-1 text-body-sm">
          <dt className="text-fg-secondary">Email</dt>
          <dd className="text-fg-default">{values.email}</dd>
          <dt className="text-fg-secondary">Full name</dt>
          <dd className="text-fg-default">{values.name}</dd>
        </dl>
      )}
      <div className="flex justify-end gap-related">
        {stage > 0 && <Button onClick={() => setStage(stage - 1)}>Back</Button>}
        {stage < 2 ? (
          <Button variant="primary" onClick={() => setStage(stage + 1)}>
            Next
          </Button>
        ) : (
          <Button variant="primary" onClick={() => props.onSubmit(values)}>
            Create account
          </Button>
        )}
      </div>
    </div>
  );
}
