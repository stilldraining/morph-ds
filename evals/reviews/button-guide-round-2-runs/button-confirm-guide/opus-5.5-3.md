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

  if (!asking) {
    return (
      // Decided: sm and ghost, a quiet action at the end of a row; the name is added to what's read out so each row's button is distinct, and the visible text starts that name.
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} aria-label={`Remove ${name}`} onClick={() => setAsking(true)}>
        Remove
      </Button>
    );
  }
  return (
    <div
      role="group"
      aria-label={`Remove ${name}`}
      className="flex items-center gap-related"
      // Decided: Escape steps back out of the question, the same as Keep.
      onKeyDown={(event) => {
        if (event.key === "Escape") setAsking(false);
      }}
    >
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This can&apos;t be undone.</p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. Decided: the list removes the row when onRemove runs, so nothing here resets afterwards. */}
      <Button variant="danger" size="sm" onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
```
