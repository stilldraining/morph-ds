"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/* The system has no text field yet, so this is a plain input in the system's tokens. */
const input =
  "h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-sm text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:bg-lift-hover disabled:cursor-not-allowed disabled:border-line-disabled disabled:bg-disabled disabled:text-fg-disabled";

export type ProfileCardProps = {
  /** Called with the form's values when Save is pressed. */
  onSave?: (data: FormData) => void;
  /** Called when Cancel is pressed. */
  onCancel?: () => void;
};

/** How the person appears to the team: a name and an email, saved or cancelled. */
export function ProfileCard({ onSave, onCancel }: ProfileCardProps) {
  const nameId = React.useId();
  const emailId = React.useId();

  return (
    <Card className="gap-group max-w-form">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form
        className="flex flex-col gap-group"
        onSubmit={(event) => {
          event.preventDefault();
          onSave?.(new FormData(event.currentTarget));
        }}
      >
        <div className="flex flex-col gap-related">
          <label htmlFor={nameId} className="text-label-md text-fg-default">
            Name
          </label>
          <input id={nameId} name="name" type="text" autoComplete="name" className={input} />
        </div>
        <div className="flex flex-col gap-related">
          <label htmlFor={emailId} className="text-label-md text-fg-default">
            Email
          </label>
          <input id={emailId} name="email" type="email" autoComplete="email" className={input} />
        </div>
        <div className="flex justify-end gap-related">
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </div>
      </form>
    </Card>
  );
}
