import { useId } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const inputClass =
  "w-full rounded-control border border-line-default bg-surface-recess px-3 py-2 text-body-md text-fg-default placeholder:text-fg-tertiary focus-ring";

export function ProfileCard() {
  const nameId = useId();
  const emailId = useId();
  return (
    <Card className="max-w-form gap-group">
      <div className="flex flex-col gap-related">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form className="flex flex-col gap-group">
        <div className="flex flex-col gap-related">
          <label htmlFor={nameId} className="text-label-md text-fg-default">
            Name
          </label>
          <input id={nameId} name="name" type="text" autoComplete="name" className={inputClass} />
        </div>
        <div className="flex flex-col gap-related">
          <label htmlFor={emailId} className="text-label-md text-fg-default">
            Email
          </label>
          <input id={emailId} name="email" type="email" autoComplete="email" className={inputClass} />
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
