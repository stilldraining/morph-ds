// Generated from components/ui/tooltip.docs.ts by npm run guides:build: example 2, "Adding to what's on screen: the full date behind a short one". Don't edit.
import { Tooltip } from "@/components/ui/tooltip";

export function Posted({ at }: { at: Date }) {
  const full = at.toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short" });
  const short = at.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return (
    <Tooltip content={full} side="bottom" align="start">
      <time dateTime={at.toISOString()} tabIndex={0} className="rounded-inline text-body-sm text-fg-tertiary focus-ring">
        {short}
      </time>
    </Tooltip>
  );
}
