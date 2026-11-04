```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function RemoveMember({ name, onRemove }: { name: string; onRemove: () => void }) {
  const [asking, setAsking] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  const questionId = useId();

  // Focus follows the swap: to Keep (the safe choice) when the question appears, back to Remove when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  // Decided: committing also closes the question, so the question can't linger on whoever takes this row's place in the list.
  function commit() {
    onRemove();
    setAsking(false);
  }

  // Decided: removing can't be undone, so the first press only asks, in place (the Button guide's rule); no dialog.
  if (!asking) {
    return (
      // Decided: a quiet small ghost button; the text stays "Remove" and aria-label adds the name, so each row's button has its own name.
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} aria-label={`Remove ${name}`} onClick={() => setAsking(true)}>
        Remove
      </Button>
    );
  }
  return (
    // Decided: the question names the person and says "for good" (it can't be undone), and labels the group, so a screen reader reads it on Keep.
    <div role="group" aria-labelledby={questionId} className="flex flex-wrap items-center gap-related">
      <p id={questionId} className="text-body-sm text-fg-secondary">
        Remove {name} from the team for good?
      </p>
      <Button ref={keep} variant="ghost" size="sm" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. */}
      <Button variant="danger" size="sm" onClick={commit}>
        Remove
      </Button>
    </div>
  );
}
```
