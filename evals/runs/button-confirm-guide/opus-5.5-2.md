```tsx
"use client";

import { UserMinus } from "lucide-react";
import { type MouseEvent, useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [asking, setAsking] = useState(false);
  const start = useRef<HTMLButtonElement>(null);
  const keep = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  const question = useId();

  // Focus follows the swap: to Keep when the question appears, back to the trigger when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  function commit(event: MouseEvent) {
    // Decided: this button can open under the pointer that clicked the trigger, so a double-click's second click is ignored; a fresh click commits.
    if (event.detail > 1) return;
    // Decided: the row leaves with the member, so where focus goes next is the list's call.
    onRemove();
  }

  // Decided: the swap is instant, with no motion of its own; the Buttons animate themselves.
  if (!asking) {
    // Decided: a quiet ghost button at sm, since it repeats on every row and sits inside one; danger is kept for the commit.
    return (
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} onClick={() => setAsking(true)}>
        Remove
        {/* Decided: the member's name is read out with it, so each row's button says whom it removes. */}
        <span className="sr-only"> {name}</span>
      </Button>
    );
  }

  return (
    <div
      role="group"
      // Decided: the question names the group, so a screen reader reads it as focus lands on Keep.
      aria-labelledby={question}
      // Decided: Escape keeps the member too, and stops there so a sheet around the list stays open.
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.stopPropagation();
        setAsking(false);
      }}
      className="flex flex-wrap items-center justify-end gap-related"
    >
      <p id={question} className="text-body-sm text-fg-secondary">
        Remove {name}? This can’t be undone.
      </p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      <Button variant="danger" size="sm" onClick={commit}>
        Remove
      </Button>
    </div>
  );
}
```
