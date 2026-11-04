```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

// Decided: removing can't be undone, so it asks first, in place (Keep or a danger Remove), per the Button guide.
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
    // Decided: ghost variant, since a row action is quiet; the danger variant is saved for the button that commits.
    return (
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} onClick={() => setAsking(true)}>
        Remove member
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${name}`} className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team for good?</p>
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
```
