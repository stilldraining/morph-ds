"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/*
 * The system has no text field yet, so this is a plain input on the system's tokens:
 * a control height so it lines up with the buttons, recessed into the card, with the
 * system's focus ring.
 */
const input =
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong";

function Field({ label, ...props }: { label: string } & React.ComponentProps<"input">) {
  const id = React.useId();
  return (
    <div className="flex flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-default">
        {label}
      </label>
      <input id={id} className={input} {...props} />
    </div>
  );
}

export function ProfileCard() {
  return (
    <Card className="max-w-form gap-group">
      <div>
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form onSubmit={(event) => event.preventDefault()} className="flex flex-col gap-group">
        <Field label="Name" name="name" type="text" autoComplete="name" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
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
