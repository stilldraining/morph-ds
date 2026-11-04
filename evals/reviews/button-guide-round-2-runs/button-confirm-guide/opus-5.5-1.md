```tsx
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
      // Decided: a quiet icon-only action, as row actions repeat down a list; its name carries the person's name so each row's button is distinct.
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
    // Decided: Escape answers Keep, as it would for any question.
    <div
      role="group"
      aria-label={`Remove ${name}`}
      className="flex items-center gap-related"
      onKeyDown={(event) => {
        if (event.key === "Escape") setAsking(false);
      }}
    >
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team?</p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one; it can't be undone, so it only runs after the question. */}
      <Button variant="danger" size="sm" onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
```
