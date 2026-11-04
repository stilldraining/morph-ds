```tsx
// components/remove-member.tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

// Removing can't be undone, so it asks first, in place, as the system's destructive pattern does.
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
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
    // Size sm (32px) so it sits quietly at the end of a list row; ghost, since removing is not the row's main action.
    return (
      <Button ref={start} size="sm" variant="ghost" icon={<UserMinus />} onClick={() => setAsking(true)}>
        Remove member
      </Button>
    );
  }
  // The group is named for the person so a screen reader hears who the question is about.
  return (
    <div role="group" aria-label={`Remove ${name}`} className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This can&apos;t be undone.</p>
      <Button ref={keep} size="sm" variant="ghost" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. The row leaves the list on removal, so this does not reset itself. */}
      <Button size="sm" variant="danger" onClick={() => onRemove()}>
        Remove
      </Button>
    </div>
  );
}
```