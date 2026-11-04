import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export function ProfileCard() {
  return (
    <Card className="max-w-form gap-group">
      <div className="flex flex-col gap-related">
        <CardTitle as="h2" className="text-heading-md">
          Profile
        </CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>
      <form
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-group"
      >
        <label className="flex flex-col gap-related text-label-md text-fg-default">
          Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            className="focus-ring h-control-md rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default transition-state"
          />
        </label>
        <label className="flex flex-col gap-related text-label-md text-fg-default">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            className="focus-ring h-control-md rounded-control border border-line-default bg-surface-recess px-related text-body-md text-fg-default transition-state"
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
