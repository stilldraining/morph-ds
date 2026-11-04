```tsx
"use client";

import { Send, Trash2 } from "lucide-react";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";

export function InviteFooter(props: {
  emails: string[];
  onCancel: () => void;
  onSend: () => Promise<void>;
  onClear: () => void;
}) {
  const { emails, onCancel, onSend, onClear } = props;
  const [sending, setSending] = useState(false);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const reasonId = useId();
  const empty = emails.length === 0;

  async function handleSend() {
    if (sending || empty) return;
    setSending(true);
    try {
      await onSend();
    } finally {
      // Decided: the button becomes usable again whether the send succeeds or fails; reporting errors is the dialog's job.
      setSending(false);
    }
  }

  return (
    <div className="flex items-center gap-related">
      {/* Decided: clearing can't be undone, so it asks once in place before it destroys; it's disabled while the list is empty or a send is pending. */}
      {confirmingClear ? (
        <div className="flex items-center gap-related">
          <p className="text-body-sm text-fg-secondary">Remove every address?</p>
          <Button variant="ghost" size="sm" onClick={() => setConfirmingClear(false)}>
            Keep
          </Button>
          <Button
            variant="danger"
            size="sm"
            icon={<Trash2 />}
            onClick={() => {
              setConfirmingClear(false);
              onClear();
            }}
          >
            Clear list
          </Button>
        </div>
      ) : (
        <Button
          variant="ghost"
          icon={<Trash2 />}
          disabled={empty || sending}
          onClick={() => setConfirmingClear(true)}
        >
          Clear list
        </Button>
      )}

      <div className="ms-auto flex items-center gap-related">
        {empty && (
          <p id={reasonId} className="text-body-sm text-fg-secondary">
            Add at least one email address.
          </p>
        )}
        {/* Decided: Cancel stays usable while sending, so people can always leave the dialog. */}
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          variant="primary"
          icon={<Send />}
          loading={sending}
          disabled={empty}
          aria-describedby={empty ? reasonId : undefined}
          onClick={handleSend}
        >
          Send invites
        </Button>
      </div>
    </div>
  );
}
```
