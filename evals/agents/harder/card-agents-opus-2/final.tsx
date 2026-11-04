import { useId } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/*
 * The system has no text field yet, so this is a plain input on the system's tokens:
 * a control height so it lines up with the buttons, recessed into the card, and the
 * shared focus ring.
 */
const field =
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong";

/** How others see you on the team: a name and an email, saved together. */
export function ProfileCard() {
  const id = useId();
  return (
    <Card className="max-w-form">
      <CardTitle as="h2">Profile</CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>
      <form className="mt-group flex flex-col gap-group">
        <div className="flex flex-col gap-related">
          <label htmlFor={`${id}-name`} className="text-label-md text-fg-default">
            Name
          </label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" className={field} />
        </div>
        <div className="flex flex-col gap-related">
          <label htmlFor={`${id}-email`} className="text-label-md text-fg-default">
            Email
          </label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" className={field} />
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
