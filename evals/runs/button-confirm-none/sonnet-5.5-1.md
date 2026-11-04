```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

// Decision: removal can't be undone, so it needs a confirmation step. I confirm inline in the row
// (no dialog) so this file depends only on Button, whose existence I can be sure of.
// Decision: assumed Button takes shadcn-style `variant` ("outline" | "destructive" | "ghost") and `size="sm"`.
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [confirming, setConfirming] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const wasConfirming = useRef(false);

  // Decision: move focus to the safe choice (Cancel) when confirming, and back to the trigger on cancel.
  useEffect(() => {
    if (confirming) {
      cancelRef.current?.focus();
    } else if (wasConfirming.current) {
      triggerRef.current?.focus();
    }
    wasConfirming.current = confirming;
  }, [confirming]);

  if (!confirming) {
    return (
      <Button
        ref={triggerRef}
        type="button"
        variant="outline"
        size="sm"
        // Decision: the visible label is the action; the name is added so each row is distinct to screen readers.
        aria-label={`Remove ${name} from the team`}
        onClick={() => setConfirming(true)}
      >
        <UserMinus aria-hidden="true" />
        Remove member
      </Button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Confirm removing ${name}`}
      className={cn("flex items-center gap-2")}
      // Decision: Escape backs out of the confirmation without removing anyone.
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          setConfirming(false);
        }
      }}
    >
      <span className="text-sm" role="status">
        Remove {name}? This can&apos;t be undone.
      </span>
      <Button
        ref={cancelRef}
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setConfirming(false)}
      >
        Cancel
      </Button>
      <Button
        type="button"
        variant="destructive"
        size="sm"
        // Decision: no loading or success state; the parent owns what happens after onRemove (the row will usually unmount).
        onClick={() => {
          setConfirming(false);
          onRemove();
        }}
      >
        Remove member
      </Button>
    </div>
  );
}
```
