"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

/**
 * Takes a member off the team, at the end of their row. Removing can't be undone, so it
 * asks first, in place: the button gives way to the question, with Keep and a danger
 * button that commits.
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
      <Button ref={start} variant="ghost" size="xs" icon={<UserMinus />} aria-label={`Remove ${name}`} onClick={() => setAsking(true)}>
        Remove
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${name}`} className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This cannot be undone.</p>
      <Button ref={keep} variant="ghost" size="xs" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. */}
      <Button variant="danger" size="xs" onClick={() => onRemove()}>
        Remove
      </Button>
    </div>
  );
}
