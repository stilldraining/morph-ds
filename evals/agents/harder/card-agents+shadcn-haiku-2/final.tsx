import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

// A plain card: it holds actions, so it can't be a link card.
export function ProfileCard() {
  return (
    <Card className="max-w-form gap-group">
      <CardTitle as="h2">Profile</CardTitle>
      <CardDescription>How others see you on the team.</CardDescription>
      <form className="flex flex-col gap-group" onSubmit={(event) => event.preventDefault()}>
        <label className="flex flex-col gap-related text-label-md text-fg-default">
          Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            className="h-control-md w-full rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default placeholder:text-fg-tertiary focus-ring"
          />
        </label>
        <label className="flex flex-col gap-related text-label-md text-fg-default">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            className="h-control-md w-full rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default placeholder:text-fg-tertiary focus-ring"
          />
        </label>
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
