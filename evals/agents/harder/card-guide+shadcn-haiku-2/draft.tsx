import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/*
 * The system has no text field yet, so this plain input takes the system's tokens: the control
 * height of a button, a recessed fill, and the same focus ring.
 */
const field =
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary hover:border-line-strong transition-state focus-ring";

/** A profile card: how others see you on the team, with name and email to edit. */
export function ProfileCard() {
  const nameId = React.useId();
  const emailId = React.useId();

  return (
    <Card className="max-w-form">
      <div className="flex flex-col gap-group">
        <div className="flex flex-col gap-related">
          <CardTitle as="h2">Profile</CardTitle>
          <CardDescription>How others see you on the team.</CardDescription>
        </div>

        <div className="flex flex-col gap-group">
          <div className="flex flex-col gap-related">
            <label htmlFor={nameId} className="text-label-md text-fg-secondary">
              Name
            </label>
            <input id={nameId} name="name" type="text" autoComplete="name" className={field} />
          </div>

          <div className="flex flex-col gap-related">
            <label htmlFor={emailId} className="text-label-md text-fg-secondary">
              Email
            </label>
            <input id={emailId} name="email" type="email" autoComplete="email" className={field} />
          </div>
        </div>

        <div className="flex justify-end gap-related">
          <Button variant="ghost">Cancel</Button>
          <Button variant="primary">Save</Button>
        </div>
      </div>
    </Card>
  );
}
