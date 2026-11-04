```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

// Removing a member takes them off the team for good, so it asks first, in place, as the DeleteProject example does.
// Decided: the swap is instant, with no motion of its own; the Button's press motion covers the clicks.
// Decided: Keep takes focus when the question appears, so a stray Enter never removes anyone.
// Decided: Escape also keeps the member. The row is expected to unmount once onRemove has run.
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
      <Button
        ref={start}
        variant="ghost"
        size="sm"
        icon={<UserMinus />}
        // Decided: the visible "Remove" repeats down the list, so the name is added for screen readers.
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
      onKeyDown={(event) => {
        if (event.key === "Escape") setAsking(false);
      }}
    >
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This can&apos;t be undone.</p>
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
