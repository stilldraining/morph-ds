"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Values = { email: string; password: string; name: string };

const stages = ["Account", "Profile", "Review"];

export function SignupWizard(props: { onSubmit: (values: { email: string; password: string; name: string }) => void }) {
  const [stage, setStage] = useState(0);
  const [values, setValues] = useState<Values>({ email: "", password: "", name: "" });
  const heading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  // Focus moves to the new stage's heading after a change of stage, so the change is read out.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    heading.current?.focus();
  }, [stage]);

  function go(next: number) {
    moveFocus.current = true;
    setStage(next);
  }

  function set(field: keyof Values) {
    return (event: React.ChangeEvent<HTMLInputElement>) => setValues((current) => ({ ...current, [field]: event.target.value }));
  }

  return (
    <div className="mx-auto flex w-full max-w-form flex-col gap-section px-gutter py-section">
      <header className="flex flex-col gap-related">
        <p className="text-body-sm text-fg-secondary">
          Step {stage + 1} of {stages.length}
        </p>
        <h1 ref={heading} tabIndex={-1} className="text-title-sm text-fg-default outline-none">
          {stages[stage]}
        </h1>
      </header>

      {stage === 0 && (
        <form
          className="flex flex-col gap-group"
          onSubmit={(event) => {
            event.preventDefault();
            go(1);
          }}
        >
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" required autoComplete="email" value={values.email} onChange={set("email")} />
            <FieldError match="valueMissing">Enter your email address.</FieldError>
            <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
          </Field>
          <Field name="password">
            <FieldLabel>Password</FieldLabel>
            <Input type="password" required autoComplete="new-password" value={values.password} onChange={set("password")} />
            <FieldError match="valueMissing">Choose a password.</FieldError>
          </Field>
          <Button type="submit" variant="primary" className="self-start">
            Next
          </Button>
        </form>
      )}

      {stage === 1 && (
        <form
          className="flex flex-col gap-group"
          onSubmit={(event) => {
            event.preventDefault();
            go(2);
          }}
        >
          <Field name="name">
            <FieldLabel>Full name</FieldLabel>
            <Input required autoComplete="name" value={values.name} onChange={set("name")} />
            <FieldError match="valueMissing">Enter your full name.</FieldError>
          </Field>
          <div className="flex gap-related">
            <Button variant="ghost" onClick={() => go(0)}>
              Back
            </Button>
            <Button type="submit" variant="primary">
              Next
            </Button>
          </div>
        </form>
      )}

      {stage === 2 && (
        <form
          className="flex flex-col gap-group"
          onSubmit={(event) => {
            event.preventDefault();
            props.onSubmit(values);
          }}
        >
          <dl className="flex flex-col gap-group">
            <div className="flex flex-col gap-related">
              <dt className="text-label-md text-fg-secondary">Full name</dt>
              <dd className="text-body-md text-fg-default">{values.name}</dd>
            </div>
            <div className="flex flex-col gap-related">
              <dt className="text-label-md text-fg-secondary">Email</dt>
              <dd className="text-body-md text-fg-default">{values.email}</dd>
            </div>
            <div className="flex flex-col gap-related">
              <dt className="text-label-md text-fg-secondary">Password</dt>
              <dd className="text-body-md text-fg-default">{"•".repeat(values.password.length)}</dd>
            </div>
          </dl>
          <div className="flex gap-related">
            <Button variant="ghost" onClick={() => go(1)}>
              Back
            </Button>
            <Button type="submit" variant="primary">
              Create account
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
