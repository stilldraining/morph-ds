"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/cn";

/*
 * There's no text field in the system yet, so this is a plain input built from its tokens:
 * a control height so it lines up with the buttons, the control corner, a recessed fill
 * and the shared focus ring.
 */
const inputClasses = cn(
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3",
  "text-body-md text-fg-default placeholder:text-fg-tertiary",
  "transition-state focus-ring hover:border-line-strong",
  "disabled:cursor-not-allowed disabled:border-line-disabled disabled:bg-disabled disabled:text-fg-disabled",
);

function TextField({ label, ...props }: { label: string } & Omit<React.ComponentProps<"input">, "id" | "className">) {
  const id = React.useId();
  return (
    <div className="flex flex-col gap-related">
      <label htmlFor={id} className="text-label-md text-fg-default">
        {label}
      </label>
      <input id={id} className={inputClasses} {...props} />
    </div>
  );
}

export function ProfileCard() {
  return (
    // A plain card, not a link card: it holds buttons of its own.
    <Card className="max-w-form gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
        className="flex flex-col gap-group"
      >
        <TextField label="Name" name="name" type="text" autoComplete="name" />
        <TextField label="Email" name="email" type="email" autoComplete="email" />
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
