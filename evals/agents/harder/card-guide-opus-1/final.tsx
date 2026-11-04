"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/*
 * The system has no text field yet, so this is a plain input on the system's tokens: a
 * control height so it lines up with the buttons, the control corner, and the default
 * line that turns strong on hover. The fill stays clear, like the card it sits in.
 */
const input =
  "h-control-md w-full rounded-control border border-line-default bg-transparent px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring hover:border-line-strong";

function Field({ label, className, ...props }: { label: string } & React.ComponentProps<"input">) {
  const id = React.useId();
  return (
    <div className={cn("flex flex-col gap-related", className)}>
      <label htmlFor={id} className="text-label-md text-fg-default">
        {label}
      </label>
      <input id={id} className={input} {...props} />
    </div>
  );
}

/** The person's name and email, as others on the team see them. */
export function ProfileCard() {
  return (
    <Card className="max-w-form">
      <CardTitle as="h2">Profile</CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>
      <form
        // Nothing to save to yet; keeps the page from reloading on submit.
        onSubmit={(event) => event.preventDefault()}
        className="mt-group flex flex-col gap-group"
      >
        <Field label="Name" name="name" autoComplete="name" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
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
