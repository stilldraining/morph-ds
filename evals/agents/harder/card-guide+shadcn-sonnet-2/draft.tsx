import * as React from "react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/*
 * The system has no text field yet, so this is a plain input on the system's tokens:
 * control height, control corners, a see-through lift fill that sits a step above the card,
 * and the shared focus ring.
 */
const inputClasses =
  "h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:bg-lift-hover disabled:cursor-not-allowed disabled:border-line-disabled disabled:bg-disabled disabled:text-fg-disabled";

function Field({ label, className, id, ...props }: { label: string } & React.ComponentProps<"input">) {
  const generated = React.useId();
  const inputId = id ?? generated;
  return (
    <div className="flex flex-col gap-related">
      <label htmlFor={inputId} className="text-label-md text-fg-default">
        {label}
      </label>
      <input id={inputId} className={cn(inputClasses, className)} {...props} />
    </div>
  );
}

/** The profile settings: how others see you on the team. */
export function ProfileCard() {
  return (
    <Card className="max-w-form gap-group">
      <form className="flex flex-col gap-group">
        <div className="flex flex-col gap-1">
          <CardTitle as="h2">Profile</CardTitle>
          <CardDescription>How others see you on the team.</CardDescription>
        </div>
        <Field label="Name" name="name" type="text" autoComplete="name" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <div className="flex justify-end gap-related">
          <Button>Cancel</Button>
          <Button variant="primary" type="submit">
            Save
          </Button>
        </div>
      </form>
    </Card>
  );
}
