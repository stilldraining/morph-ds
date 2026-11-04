```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

// Decided: placement (ml-auto and the like) is the row's to give, so this takes no className.
export function RemoveMember({ name, onRemove }: { name: string; onRemove: () => void }) {
  // It can't be undone, so it asks first, in place: the button gives way to the question.
  const [asking, setAsking] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  // Focus follows the swap: to Keep (the safe side) when the question appears, back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  if (!asking) {
    return (
      // Decided: ghost and sm, so a list of these stays quiet; only the button that commits is danger.
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} onClick={() => setAsking(true)}>
        Remove member
      </Button>
    );
  }
  return (
    // Decided: the group is named for the person, so each row's question is told apart from the others.
    <div role="group" aria-label={`Remove ${name}`} className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">{`Remove ${name} from the team? This can't be undone.`}</p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* Decided: nothing resets after onRemove; the list drops this row when the member goes. */}
      <Button variant="danger" size="sm" onClick={() => onRemove()}>
        Remove
      </Button>
    </div>
  );
}
```
