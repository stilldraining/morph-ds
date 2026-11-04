import * as React from "react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/*
 * There's no text field in the system yet, so this input is styled with the same tokens
 * a control uses: the control height, the default edge, the recess surface and the body type.
 */
const field = cn(
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3",
  "text-body-md text-fg-default placeholder:text-fg-tertiary",
  "transition-state focus-ring",
);

/** A profile card: the user's name and email, with Cancel and Save. */
export function ProfileCard() {
  const nameId = React.useId();
  const emailId = React.useId();

  return (
    <Card className="gap-group max-w-form">
      <CardTitle as="h2" className="text-heading-md">
        Profile
      </CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>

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

      <div className="flex justify-end gap-related">
        <Button variant="secondary">Cancel</Button>
        <Button variant="primary">Save</Button>
      </div>
    </Card>
  );
}
