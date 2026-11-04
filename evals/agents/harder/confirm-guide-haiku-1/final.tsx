"use client";

import { UserMinus } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * The action at the end of a member's row. Removing takes the person off the team and
 * can't be undone, so the button gives way to a question first, in place: Keep, or the
 * danger button that commits.
 */
export function RemoveMember({ name, onRemove }: { name: string; onRemove: () => void }) {
  const [asking, setAsking] = React.useState(false);
  const keep = React.useRef<HTMLButtonElement>(null);
  const start = React.useRef<HTMLButtonElement>(null);
  const asked = React.useRef(false);
  // Focus follows the swap: to Keep when the question appears, back to the button when it goes.
  React.useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  if (!asking) {
    return (
      <Button
        ref={start}
        variant="ghost"
        size="xs"
        icon={<UserMinus />}
        aria-label={`Remove ${name}`}
        onClick={() => setAsking(true)}
      >
        Remove
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${name}`} className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This can’t be undone.</p>
      <Button ref={keep} variant="ghost" size="xs" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. */}
      <Button variant="danger" size="xs" onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
