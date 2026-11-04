"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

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
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} onClick={() => setAsking(true)} className="ml-auto">
        {/* Every row has one of these, so the name tells them apart for screen readers. */}
        Remove<span className="sr-only"> {name}</span>
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${name}`} className="ml-auto flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This can't be undone.</p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. */}
      <Button variant="danger" size="sm" onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
