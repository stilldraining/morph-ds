```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

// Decided: removal can't be undone, so the row action asks for an inline confirm (Remove -> "Remove {name}?" Cancel / Remove) instead of a modal, keeping it in the row.
// Decided: Button variants and sizes follow the shadcn names (ghost, outline, destructive; sm), since the design system's docs aren't available here.
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [confirming, setConfirming] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasConfirming = useRef(false);

  // Move focus into the confirm on open (to Cancel, the safe choice) and back to the trigger on close.
  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
    else if (wasConfirming.current) triggerRef.current?.focus();
    wasConfirming.current = confirming;
  }, [confirming]);

  if (!confirming) {
    return (
      <Button
        ref={triggerRef}
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setConfirming(true)}
        aria-label={`Remove ${name} from the team`}
      >
        <Trash2 aria-hidden="true" />
        Remove
      </Button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Confirm removing ${name}`}
      className={cn("flex items-center gap-2")}
      onKeyDown={(e) => {
        if (e.key === "Escape") setConfirming(false);
      }}
    >
      <span className="text-sm">Remove {name}? This can&apos;t be undone.</span>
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
        onClick={() => {
          setConfirming(false);
          onRemove();
        }}
      >
        Remove
      </Button>
    </div>
  );
}
```
