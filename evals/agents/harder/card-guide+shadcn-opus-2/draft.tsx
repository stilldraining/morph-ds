"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/cn";

/*
 * The system has no text field yet, so this is a plain input on the system's tokens: a
 * control-height well on the recess fill, the default edge brightening on hover, and the
 * system's focus ring.
 */
const input = cn(
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default",
  "placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong",
  "disabled:cursor-not-allowed disabled:border-line-disabled disabled:bg-disabled disabled:text-fg-disabled",
);

function Field({ label, ...props }: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className="flex flex-col gap-related">
      <span className="text-label-md text-fg-default">{label}</span>
      <input className={input} {...props} />
    </label>
  );
}

/** The profile form: name and email, with Save as the one main action. */
export function ProfileCard() {
  return (
    <Card className="w-full max-w-form gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form onSubmit={(event) => event.preventDefault()} className="flex flex-col gap-group">
        <Field label="Name" name="name" type="text" autoComplete="name" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <div className="flex justify-end gap-related">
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
