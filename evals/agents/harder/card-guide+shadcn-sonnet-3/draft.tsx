import { useId } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/* No text field in the system yet: a plain input on the system's tokens, sized to line up with Button. */
const input =
  "h-control-md w-full rounded-control border border-line-default bg-lift px-3 text-body-md text-fg-default " +
  "placeholder:text-fg-tertiary transition-state focus-ring hover:bg-lift-hover disabled:cursor-not-allowed " +
  "disabled:border-line-disabled disabled:bg-disabled disabled:text-fg-disabled";

/** How others see you on the team: a name and an email, saved or cancelled together. */
export function ProfileCard() {
  const id = useId();
  const nameId = `${id}-name`;
  const emailId = `${id}-email`;
  return (
    <Card className="max-w-form gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form className="flex flex-col gap-group">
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
          <Button variant="ghost">Cancel</Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </div>
      </form>
    </Card>
  );
}
