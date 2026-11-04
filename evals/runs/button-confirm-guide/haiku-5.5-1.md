```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

// Removing can't be undone, so it asks first, in place: the button gives way to the question.
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [asking, setAsking] = useState(false);
  // The question describes both buttons, so a screen reader reads it when focus lands on them.
  const question = useId();
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  // Focus follows the swap: to Keep when the question appears (so a stray Enter cancels), back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  const commit = () => {
    onRemove();
    // The row normally leaves with the member; if it stays, close the question and return focus to the button.
    setAsking(false);
  };

  // The swap is instant: the Button brings its own motion, and nothing else moves.
  if (!asking) {
    return (
      <Button ref={start} variant="ghost" icon={<UserMinus />} className="ml-auto" onClick={() => setAsking(true)}>
        Remove member
        {/* Read after the label, so a screen reader tells each row's button apart. */}
        <span className="sr-only"> {name}</span>
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${name}`} className="ml-auto flex items-center gap-related">
      <p id={question} className="text-body-sm text-fg-secondary">
        Remove {name} from the team? This cannot be undone.
      </p>
      <Button ref={keep} variant="ghost" aria-describedby={question} onClick={() => setAsking(false)}>
        Keep
      </Button>
      <Button variant="danger" aria-describedby={question} onClick={commit}>
        Remove
      </Button>
    </div>
  );
}
```
