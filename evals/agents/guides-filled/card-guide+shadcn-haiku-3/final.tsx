"use client";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ProfileCard() {
  return (
    <Card className="gap-group">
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
          <Input name="name" autoComplete="name" />
        </Field>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input name="email" type="email" autoComplete="email" />
        </Field>
        <div className="flex justify-end gap-related">
          <Button variant="secondary">Cancel</Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </div>
      </form>
    </Card>
  );
}
