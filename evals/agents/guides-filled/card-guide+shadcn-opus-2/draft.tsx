"use client";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ProfileCard() {
  return (
    <Card className="max-w-form gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form
        className="flex flex-col gap-group"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <Field name="name">
          <FieldLabel>Name</FieldLabel>
          <Input name="name" required autoComplete="name" />
          <FieldError match="valueMissing">Enter your name.</FieldError>
        </Field>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input name="email" type="email" required autoComplete="email" />
          <FieldError match="valueMissing">Enter your email address.</FieldError>
          <FieldError match="typeMismatch">Enter an email address like name@example.com.</FieldError>
        </Field>
        <div className="flex justify-end gap-related">
          {/* Cancel puts back what the fields held before editing. */}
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
