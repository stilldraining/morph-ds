import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const field = "h-control-md w-full rounded-control border border-line-strong bg-lift px-3 text-body-md text-fg-default focus-ring";

export function ProfileCard() {
  return (
    <Card className="gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <div className="flex flex-col gap-related">
        <label htmlFor="profile-name" className="text-label-md text-fg-secondary">
          Name
        </label>
        <input id="profile-name" type="text" className={field} />
      </div>
      <div className="flex flex-col gap-related">
        <label htmlFor="profile-email" className="text-label-md text-fg-secondary">
          Email
        </label>
        <input id="profile-email" type="email" className={field} />
      </div>
      <div className="flex justify-end gap-related">
        <Button>Cancel</Button>
        <Button variant="primary">Save</Button>
      </div>
    </Card>
  );
}
