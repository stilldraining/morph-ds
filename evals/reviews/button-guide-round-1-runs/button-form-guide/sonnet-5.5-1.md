```tsx
"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function InviteFooter({
  emails,
  onCancel,
  onSend,
  onClear,
}: {
  emails: string[];
  onCancel: () => void;
  onSend: () => Promise<void>;
  onClear: () => void;
}) {
  const [sending, setSending] = useState(false);
  const reasonId = useId();
  const isEmpty = emails.length === 0;

  async function handleSend() {
    setSending(true);
    try {
      await onSend();
    } finally {
      // Always leave the busy state, even if onSend rejects; the parent handles the error.
      setSending(false);
    }
  }

  return (
    // Decided: the row wraps on narrow screens; Clear list sits at the left end, the rest at the right.
    <div className={cn("flex flex-wrap items-center gap-related")}>
      {/* Decided: Clear list uses the danger variant (it can't be undone), calls onClear directly as specified (the parent decides whether to confirm first), and is disabled when there is nothing to clear or while sending. */}
      <Button variant="danger" disabled={isEmpty || sending} onClick={onClear}>
        Clear list
      </Button>

      <div className="ml-auto flex flex-wrap items-center justify-end gap-related">
        {/* Decided: the reason is visible text beside the disabled button (a disabled button leaves the tab order) and is linked to it with aria-describedby. */}
        {isEmpty && (
          <p id={reasonId} className="text-body-sm text-fg-secondary">
            Add at least one email address.
          </p>
        )}
        {/* Decided: Cancel stays usable while sending, so people can always close the dialog. */}
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          variant="primary"
          loading={sending}
          disabled={isEmpty}
          aria-describedby={isEmpty ? reasonId : undefined}
          onClick={handleSend}
        >
          Send invites
        </Button>
      </div>
    </div>
  );
}
```
