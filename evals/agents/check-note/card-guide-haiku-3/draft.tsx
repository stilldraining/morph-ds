import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** A card to edit how you appear on the team: your name and email. */
export function ProfileCard() {
  return (
    <Card className="w-full max-w-form gap-group p-6">
      <div className="flex flex-col gap-related">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>

      <div className="flex flex-col gap-group">
        <Field name="name">
          <FieldLabel>Name</FieldLabel>
          <Input autoComplete="name" />
        </Field>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" autoComplete="email" />
        </Field>
      </div>

      <div className="flex justify-end gap-related">
        <Button variant="secondary">Cancel</Button>
        <Button variant="primary" type="submit">
          Save
        </Button>
      </div>
    </Card>
  );
}
