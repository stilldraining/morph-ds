import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The team's view of you: your name and email, with Cancel and Save at the end. */
export function ProfileCard() {
  return (
    <Card>
      <CardTitle as="h2">Profile</CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>
      <div className="mt-2 flex flex-col gap-group">
        <Field name="name">
          <FieldLabel>Name</FieldLabel>
          <Input name="name" autoComplete="name" />
        </Field>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input name="email" type="email" autoComplete="email" />
        </Field>
      </div>
      <div className="mt-2 flex justify-end gap-related">
        <Button>Cancel</Button>
        <Button variant="primary">Save</Button>
      </div>
    </Card>
  );
}
