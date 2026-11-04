"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/**
 * The action at the end of a member's row. Removing someone can't be undone, so the first
 * press asks in place; only the danger button commits.
 */
export function RemoveMember({ name, onRemove }: { name: string; onRemove: () => void }) {
  const [asking, setAsking] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  // Focus follows the swap: to Keep when the question appears, back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  if (!asking) {
    return (
      <Tooltip content="Remove from team">
        <Button ref={start} variant="ghost" size="xs" icon={<UserMinus />} label={`Remove ${name}`} onClick={() => setAsking(true)} />
      </Tooltip>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${name}`} className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This can&apos;t be undone.</p>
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
