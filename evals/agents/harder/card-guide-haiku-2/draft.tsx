import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/** The team profile card: how you're shown to others, with the name and email to edit. */
export function ProfileCard() {
  const nameId = React.useId();
  const emailId = React.useId();

  return (
    <Card className="max-w-form gap-group">
      <CardTitle as="h2" className="text-heading-md">
        Profile
      </CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>

      <div className="flex flex-col gap-group pt-2">
        <div className="flex flex-col gap-related">
          <label htmlFor={nameId} className="text-label-md text-fg-secondary">
            Name
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            className="h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong"
          />
        </div>

        <div className="flex flex-col gap-related">
          <label htmlFor={emailId} className="text-label-md text-fg-secondary">
            Email
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            className="h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong"
          />
        </div>
      </div>

      <div className="flex justify-end gap-related pt-2">
        <Button type="button">Cancel</Button>
        <Button type="submit" variant="primary">
          Save
        </Button>
      </div>
    </Card>
  );
}
