```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [asking, setAsking] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  // Focus follows the swap: to Keep when the question appears, back to Remove when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  // The question replaces the button at once: no motion of its own, and the Buttons animate themselves.
  if (!asking) {
    // A row action: sm, at the row's end. Named with the member, so each row's button is told apart.
    return (
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} aria-label={`Remove ${name}`} className="ml-auto" onClick={() => setAsking(true)}>
        Remove
      </Button>
    );
  }

  // Asks first, in place: nothing is removed until the danger button is pressed. It names the member and says it can't be undone.
  return (
    <div role="group" aria-label={`Remove ${name}`} className="ml-auto flex flex-wrap items-center justify-end gap-related">
      <p className="text-body-sm text-fg-secondary">{`Remove ${name} from the team? This can't be undone.`}</p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The list removes the row, and this button with it, so where focus lands next is the list's to set. */}
      <Button variant="danger" size="sm" aria-label={`Remove ${name}`} onClick={() => onRemove()}>
        Remove
      </Button>
    </div>
  );
}
```
