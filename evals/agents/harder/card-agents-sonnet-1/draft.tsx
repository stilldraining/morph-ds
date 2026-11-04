import { useId } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

// No text field component in the system yet, so this is a plain input on its tokens.
const input =
  "h-10 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default focus-ring";

function Field({ label, type, name }: { label: string; type: string; name: string }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-default">
        {label}
      </label>
      <input id={id} name={name} type={type} className={input} />
    </div>
  );
}

export function ProfileCard() {
  return (
    <Card className="max-w-form">
      <CardTitle as="h2">Profile</CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>
      <form className="flex flex-col gap-group pt-group">
        <Field label="Name" type="text" name="name" />
        <Field label="Email" type="email" name="email" />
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
