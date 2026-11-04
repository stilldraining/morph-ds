import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/** A text field, styled with the system's tokens until morph-ds has one. */
const field =
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring";

export function ProfileCard() {
  const nameId = React.useId();
  const emailId = React.useId();

  return (
    <Card className="max-w-form">
      <CardTitle as="h2">Profile</CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>

      <div className="mt-group flex flex-col gap-group">
        <div className="flex flex-col gap-related">
          <label htmlFor={nameId} className="text-label-md text-fg-default">
            Name
          </label>
          <input id={nameId} name="name" type="text" autoComplete="name" className={field} />
        </div>

        <div className="flex flex-col gap-related">
          <label htmlFor={emailId} className="text-label-md text-fg-default">
            Email
          </label>
          <input id={emailId} name="email" type="email" autoComplete="email" className={field} />
        </div>

        <div className="flex justify-end gap-related">
          <Button variant="ghost">Cancel</Button>
          <Button variant="primary">Save</Button>
        </div>
      </div>
    </Card>
  );
}
