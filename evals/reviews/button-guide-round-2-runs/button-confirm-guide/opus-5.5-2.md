```tsx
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

  // Decided: size sm, so the action sits inside a list row without making it taller than a 40px control would.
  if (!asking) {
    return (
      // Decided: the visible text stays short ("Remove") and the accessible name adds the person, since every row has one; it starts with the visible text.
      <Button
        ref={start}
        variant="ghost"
        size="sm"
        icon={<UserMinus />}
        aria-label={`Remove ${name}`}
        onClick={() => setAsking(true)}
      >
        Remove
      </Button>
    );
  }
  return (
    <div
      role="group"
      aria-label={`Remove ${name}`}
      className="flex items-center gap-related"
      // Decided: Escape backs out of the question, the same as Keep.
      onKeyDown={(event) => {
        if (event.key === "Escape") setAsking(false);
      }}
    >
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This can't be undone.</p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. Decided: the row is expected to leave the list once onRemove runs, so focus is not moved here. */}
      <Button variant="danger" size="sm" onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
```
