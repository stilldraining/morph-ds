"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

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
      // Every row has one, so the name says whose row it acts on.
      <Tooltip content="Remove member">
        <Button
          ref={start}
          variant="ghost"
          size="sm"
          icon={<UserMinus />}
          label={`Remove ${name}`}
          onClick={() => setAsking(true)}
        />
      </Tooltip>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${name}`} className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team?</p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* It can't be undone, so the button that commits is the danger one. */}
      <Button variant="danger" size="sm" onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
