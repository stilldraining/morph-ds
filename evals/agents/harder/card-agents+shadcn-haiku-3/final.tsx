"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/** A labelled text field. morph-ds has no text field yet, so this is a plain input in the system's tokens. */
function Field({ id, label, type, name, autoComplete }: { id: string; label: string; type: string; name: string; autoComplete: string }) {
  return (
    <div className="flex flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-default">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        className="h-control-md w-full rounded-control border border-line-default bg-surface-recess px-gutter text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring"
      />
    </div>
  );
}

export function ProfileCard() {
  const id = React.useId();

  return (
    <Card>
      <CardTitle as="h2">Profile</CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>
      <form
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-group"
      >
        <Field id={`${id}-name`} label="Name" type="text" name="name" autoComplete="name" />
        <Field id={`${id}-email`} label="Email" type="email" name="email" autoComplete="email" />
        <div className="flex justify-end gap-related">
          <Button variant="ghost">Cancel</Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </div>
      </form>
    </Card>
  );
}
