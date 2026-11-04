"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/cn";

/* morph-ds has no text field yet, so the input is styled here with the system's own tokens. */
const input =
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary focus-ring transition-state";

export function ProfileCard() {
  const nameId = React.useId();
  const emailId = React.useId();

  return (
    <Card className="gap-group max-w-form">
      <CardTitle as="h2" className="text-heading-sm">
        Profile
      </CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>

      <form
        className="flex flex-col gap-group"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <div className="flex flex-col gap-related">
          <label htmlFor={nameId} className="text-label-md text-fg-secondary">
            Name
          </label>
          <input id={nameId} name="name" type="text" autoComplete="name" className={cn(input)} />
        </div>

        <div className="flex flex-col gap-related">
          <label htmlFor={emailId} className="text-label-md text-fg-secondary">
            Email
          </label>
          <input id={emailId} name="email" type="email" autoComplete="email" className={cn(input)} />
        </div>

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
