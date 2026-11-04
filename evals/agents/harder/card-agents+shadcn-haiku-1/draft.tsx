import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const field =
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default placeholder:text-fg-tertiary focus-ring";

/** Shows a person's profile fields with Save as the one main action. */
export function ProfileCard() {
  return (
    <Card className="w-full max-w-form">
      <CardTitle as="h2" className="text-heading-sm">
        Profile
      </CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>

      <div className="mt-group flex flex-col gap-group">
        <div className="flex flex-col gap-related">
          <label htmlFor="profile-name" className="text-label-md text-fg-default">
            Name
          </label>
          <input id="profile-name" name="name" type="text" className={field} />
        </div>

        <div className="flex flex-col gap-related">
          <label htmlFor="profile-email" className="text-label-md text-fg-default">
            Email
          </label>
          <input id="profile-email" name="email" type="email" className={field} />
        </div>

        <div className="flex justify-end gap-related">
          <Button variant="ghost">Cancel</Button>
          <Button variant="primary">Save</Button>
        </div>
      </div>
    </Card>
  );
}
