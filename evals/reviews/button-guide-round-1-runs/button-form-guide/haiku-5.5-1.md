```tsx
"use client";

import { Send, Trash2 } from "lucide-react";
import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function InviteFooter(props: { emails: string[]; onCancel: () => void; onSend: () => Promise<void>; onClear: () => void }) {
  const { emails, onCancel, onSend, onClear } = props;
  const [sending, setSending] = useState(false);
  // A ref, not state, so a second click in the same tick is also ignored.
  const inFlight = useRef(false);
  const hintId = useId();
  const empty = emails.length === 0;

  async function send() {
    if (inFlight.current || empty) return;
    inFlight.current = true;
    setSending(true);
    try {
      await onSend();
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-related">
      {/* Decision: runs at once with no confirm step, as specified; danger marks it as irreversible. Disabled while empty or sending. */}
      <Button variant="danger" icon={<Trash2 />} onClick={onClear} disabled={empty || sending}>
        Clear list
      </Button>
      <div className="ml-auto flex items-center gap-related">
        {/* Decision: the reason sits in the row beside the disabled button; aria-describedby links them for screen readers. */}
        {empty && (
          <p id={hintId} className="text-body-sm text-fg-secondary">
            Add at least one email address.
          </p>
        )}
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        {/* Decision: a failed send resets the busy state and the error goes to the caller; no message is shown here. */}
        <Button
          variant="primary"
          icon={<Send />}
          loading={sending}
          disabled={empty}
          aria-describedby={empty ? hintId : undefined}
          onClick={send}
        >
          Send invites
        </Button>
      </div>
    </div>
  );
}
```
