import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

/*
 * The system has no text field yet, so the inputs are plain <input>s styled with its tokens.
 * Each input sits inside its label, so the label names it without any id to keep in step.
 */
const field = "h-control-md w-full min-w-0 rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary transition-state hover:border-line-strong focus-ring";
const label = "text-label-md text-fg-secondary";

/** A profile card: how others see you on the team. */
export function ProfileCard() {
  return (
    <Card className="gap-group">
      <div className="flex flex-col gap-related">
        <CardTitle as="h2">Profile</CardTitle>
        <CardDescription>How others see you on the team.</CardDescription>
      </div>

      <div className="flex flex-col gap-group">
        <label className="flex flex-col gap-related">
          <span className={label}>Name</span>
          <input type="text" name="name" autoComplete="name" className={field} />
        </label>

        <label className="flex flex-col gap-related">
          <span className={label}>Email</span>
          <input type="email" name="email" autoComplete="email" className={field} />
        </label>
      </div>

      <div className="flex justify-end gap-related">
        <Button>Cancel</Button>
        <Button variant="primary">Save</Button>
      </div>
    </Card>
  );
}
