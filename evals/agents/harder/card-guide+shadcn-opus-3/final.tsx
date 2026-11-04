"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/*
 * The system has no text field yet, so this is a plain input on its tokens: a control
 * height so it lines up with the buttons, a default line that strengthens on hover, and
 * the system's focus ring.
 */
const input =
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default " +
  "placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong " +
  "disabled:border-line-disabled disabled:bg-disabled disabled:text-fg-disabled";

function TextField({ label, ...props }: React.ComponentProps<"input"> & { id: string; label: string }) {
  return (
    <div className="flex flex-col gap-related">
      <label htmlFor={props.id} className="text-label-md text-fg-default">
        {label}
      </label>
      <input className={input} {...props} />
    </div>
  );
}

export function ProfileCard() {
  return (
    <Card className="max-w-form gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form onSubmit={(event) => event.preventDefault()} className="flex flex-col gap-group">
        <TextField id="profile-name" name="name" label="Name" type="text" autoComplete="name" />
        <TextField id="profile-email" name="email" label="Email" type="email" autoComplete="email" />
        <div className="flex justify-end gap-related">
          {/* Reset puts the fields back as they were. */}
          <Button type="reset" variant="ghost">
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </div>
      </form>
    </Card>
  );
}
