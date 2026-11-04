```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function RemoveMember({ name, onRemove }: { name: string; onRemove: () => void }) {
  const [asking, setAsking] = useState(false);
  const start = useRef<HTMLButtonElement>(null);
  const keep = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  const question = useId();
  // Focus follows the swap: to Keep when the question appears, back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  // Decided: size sm for a list row, the same on all three buttons so the row's height holds when the question appears.
  if (!asking) {
    // Decided: the button reads "Remove"; the member's name, hidden, tells one row's button from the next when read out.
    return (
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} onClick={() => setAsking(true)}>
        Remove<span className="sr-only"> {name}</span>
      </Button>
    );
  }
  return (
    // Decided: Escape backs out like Keep, and stops there, so a sheet holding the list stays open.
    <div
      role="group"
      aria-labelledby={question}
      className="flex items-center gap-related"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.stopPropagation();
        setAsking(false);
      }}
    >
      <p id={question} className="text-body-sm text-fg-secondary">
        Remove {name} from the team for good?
      </p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      <Button
        variant="danger"
        size="sm"
        onClick={(event) => {
          // Decided: at a row's end this sits where Remove was, so the second click of a double click doesn't count as a yes.
          if (event.detail > 1) return;
          // Decided: removing takes this row away with the member; where focus goes next is the list's call.
          onRemove();
        }}
      >
        Remove
      </Button>
    </div>
  );
}
```
