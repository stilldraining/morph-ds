```tsx
"use client";

import { UserMinus } from "lucide-react";
import { type MouseEvent, useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [asking, setAsking] = useState(false);
  const start = useRef<HTMLButtonElement>(null);
  const keep = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  const question = useId();
  const label = `Remove ${name}`;
  // Focus follows the swap: to Keep when the question appears, back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  if (!asking) {
    return (
      // Decided: icon-only and sm, quiet enough for every row; its name and tooltip say who, so each row's button is distinct.
      <Tooltip content={label}>
        <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} label={label} onClick={() => setAsking(true)} />
      </Tooltip>
    );
  }
  return (
    // Decided: Escape backs out as Keep does, and goes no further.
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
      {/* The question names the group, so a screen reader reads it on arriving at Keep. */}
      <p id={question} className="text-body-sm text-fg-secondary">
        Remove {name} from the team for good?
      </p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      <Button
        variant="danger"
        size="sm"
        onClick={(event: MouseEvent) => {
          // Decided: a double click on the trigger lands its second click here, so only a single click (or a key) commits.
          if (event.detail > 1) return;
          // The row then leaves the list; where focus goes next is the list's call.
          onRemove();
        }}
      >
        Remove
      </Button>
    </div>
  );
}
```
