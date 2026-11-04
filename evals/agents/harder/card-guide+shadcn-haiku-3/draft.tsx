import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/** A text field: a visible label above a plain input, styled with the system's tokens. */
function Field({ label, id, type = "text" }: { label: string; id: string; type?: React.HTMLInputTypeAttribute }) {
  return (
    <div className="flex flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-secondary">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        className="h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring"
      />
    </div>
  );
}

export function ProfileCard() {
  const nameId = React.useId();
  const emailId = React.useId();

  return (
    <Card className="max-w-form">
      <CardTitle as="h2" className="text-heading-sm">
        Profile
      </CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>
      <form onSubmit={(event) => event.preventDefault()} className="mt-3 flex flex-col gap-group">
        <Field label="Name" id={nameId} />
        <Field label="Email" id={emailId} type="email" />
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
