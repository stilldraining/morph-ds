```tsx
"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

// Removing a member can't be undone, so it asks first, in place, as Delete project does.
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
  // Removing closes the question too; if the row stays, focus returns to its button.
  const commit = () => {
    setAsking(false);
    onRemove();
  };

  // Motion: none of its own. The swap is instant so focus lands on Keep at once; the buttons animate themselves.
  if (!asking) {
    // Quiet row action: the icon says what happens to the person; ml-auto (placement only) sits it at the row's end; sm fits a list row.
    // The name joins the accessible name, so each row's Remove is told apart from the others.
    return (
      <Button ref={start} variant="ghost" size="sm" icon={<UserMinus />} aria-label={`Remove ${name}`} className="ml-auto" onClick={() => setAsking(true)}>
        Remove
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${name}`} className="ml-auto flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {name} from the team? This cannot be undone.</p>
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
