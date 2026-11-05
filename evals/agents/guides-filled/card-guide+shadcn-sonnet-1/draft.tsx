import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The signed-in person's name and email, as others see them. */
export function ProfileCard() {
  return (
    <Card className="gap-4">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form className="flex flex-col gap-4">
        <Field name="name">
          <FieldLabel>Name</FieldLabel>
          <Input autoComplete="name" />
        </Field>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" autoComplete="email" />
        </Field>
        <div className="flex justify-end gap-2">
          <Button>Cancel</Button>
          <Button variant="primary" type="submit">
            Save
          </Button>
        </div>
      </form>
    </Card>
  );
}
