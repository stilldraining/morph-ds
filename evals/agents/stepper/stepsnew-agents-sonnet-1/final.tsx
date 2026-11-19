"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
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
    <div className="flex max-w-form flex-col gap-group">
      <ol className="flex gap-related">
        {stages.map((label, index) => (
          <li
            key={label}
            aria-current={index === stage ? "step" : undefined}
            className={
              "flex flex-1 flex-col gap-related border-t-2 pt-related text-label-md " +
              (index === stage ? "border-line-strong text-fg-default" : index < stage ? "border-line-default text-fg-secondary" : "border-line-subtle text-fg-tertiary")
            }
          >
            <span>
              {index + 1}. {label}
            </span>
          </li>
        ))}
      </ol>
      <form
        className="flex flex-col gap-group"
        onSubmit={(event) => {
          event.preventDefault();
          if (last) onSubmit({ email, password, name });
          else setStage(stage + 1);
        }}
      >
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
          <Card className="gap-related">
            <CardTitle as="h2">Review your details</CardTitle>
            <dl className="flex flex-col gap-related text-body-md">
              <div className="flex flex-col">
                <dt className="text-body-sm text-fg-secondary">Email</dt>
                <dd className="text-fg-default">{email}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-body-sm text-fg-secondary">Password</dt>
                <dd className="text-fg-default">{"•".repeat(password.length)}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-body-sm text-fg-secondary">Full name</dt>
                <dd className="text-fg-default">{name}</dd>
              </div>
            </dl>
          </Card>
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
    </div>
  );
}
