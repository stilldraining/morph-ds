```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function RemoveMember({ name, onRemove }: { name: string; onRemove: () => void }) {
  const [asking, setAsking] = useState(false);
  const questionId = useId();
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  // Focus follows the swap: to Keep (the safe choice) when the question appears, back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  // Decided: removing can't be undone, so the button gives way to the question in place (no dialog); sm, since it sits in a row.
  if (!asking) {
    return (
      // Decided: the name read out adds who it is for, since every row has this button; it starts with the visible words.
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} aria-label={`Remove member ${name}`} onClick={() => setAsking(true)}>
        Remove member
      </Button>
    );
  }

  return (
    // Decided: the question names the group, so a screen reader reads it when focus lands on Keep.
    <div role="group" aria-labelledby={questionId} className="flex flex-wrap items-center gap-related">
      <p id={questionId} className="text-body-sm text-fg-secondary">
        Remove <span className="text-fg-default">{name}</span> from the team? This can&rsquo;t be undone.
      </p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. Decided: nothing resets after onRemove, as the row goes with the member. */}
      <Button variant="danger" size="sm" onClick={() => onRemove()}>
        Remove
      </Button>
    </div>
  );
}
```
