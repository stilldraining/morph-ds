import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/** The signed-in person's name and email, as the team sees them. */
export function ProfileCard() {
  return (
    <Card>
      <CardTitle as="h2" className="text-heading-sm">
        Profile
      </CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>

      <form
        onSubmit={(event) => {
          // Saving isn't wired up yet; keep the page from reloading on submit.
          event.preventDefault();
        }}
        className="mt-4 flex flex-col gap-group"
      >
        <div className="flex flex-col gap-related">
          <label htmlFor="profile-name" className="text-label-md text-fg-default">
            Name
          </label>
          <input
            id="profile-name"
            name="name"
            type="text"
            autoComplete="name"
            className="h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring"
          />
        </div>

        <div className="flex flex-col gap-related">
          <label htmlFor="profile-email" className="text-label-md text-fg-default">
            Email
          </label>
          <input
            id="profile-email"
            name="email"
            type="email"
            autoComplete="email"
            className="h-control-md w-full rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state focus-ring"
          />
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
