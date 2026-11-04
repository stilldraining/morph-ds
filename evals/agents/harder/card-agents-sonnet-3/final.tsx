import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const input =
  "h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default focus-ring";

export function ProfileCard() {
  return (
    <Card className="max-w-form gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form className="flex flex-col gap-group">
        <div className="flex flex-col gap-related">
          <label htmlFor="profile-name" className="text-label-md text-fg-default">
            Name
          </label>
          <input id="profile-name" name="name" type="text" autoComplete="name" className={input} />
        </div>
        <div className="flex flex-col gap-related">
          <label htmlFor="profile-email" className="text-label-md text-fg-default">
            Email
          </label>
          <input id="profile-email" name="email" type="email" autoComplete="email" className={input} />
        </div>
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
