```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

// Removing someone can't be undone, so it asks first, in place: the button gives way to a question with Keep and a danger Remove.
// No motion of its own: the Button animates itself, and the swap is instant. The row's end placement is ml-auto.
// Decision: the row unmounts on removal, so the list owns focus after that; this component doesn't move it.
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
    return (
      // The name is in the label because every row shows this button; "Remove" alone can't tell them apart.
      <Button
        ref={start}
        variant="ghost"
        icon={<UserMinus />}
        aria-label={`Remove ${name} from the team`}
        className="ml-auto"
        onClick={() => setAsking(true)}
      >
        Remove
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${name} from the team`} className="ml-auto flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This can&apos;t be undone.</p>
      <Button ref={keep} variant="ghost" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. */}
      <Button variant="danger" onClick={() => onRemove()}>
        Remove
      </Button>
    </div>
  );
}
```
