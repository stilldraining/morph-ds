import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** How others see you on the team: name and email, saved or cancelled together. */
export function ProfileCard() {
  return (
    <Card className="gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input autoComplete="name" />
      </Field>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" autoComplete="email" />
      </Field>
      <div className="flex justify-end gap-related">
        <Button>Cancel</Button>
        <Button variant="primary">Save</Button>
      </div>
    </Card>
  );
}
