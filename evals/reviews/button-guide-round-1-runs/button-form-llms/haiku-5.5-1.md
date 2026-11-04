```tsx
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Send, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/cn";
import { motionRole } from "@/lib/motion";

// Decisions the brief left open:
// - Clear list has no confirmation step (the brief asks for none). Its tooltip says it can't be undone.
// - Clear list is disabled when the list is already empty, and while invites are sending.
// - Cancel is disabled while invites are sending, so the dialog can't close mid-send.
// - If onSend rejects, the error is caught here and the button returns to ready; the caller owns showing the error.
// - The "Add at least one email address." hint sits between the two groups, so it appearing or leaving never moves a button.

export function InviteFooter(props: {
  emails: string[];
  onCancel: () => void;
  onSend: () => Promise<void>;
  onClear: () => void;
}) {
  const { emails, onCancel, onSend, onClear } = props;
  const [sending, setSending] = useState(false);
  const hasEmails = emails.length > 0;

  async function send() {
    if (sending || !hasEmails) return;
    setSending(true);
    try {
      await onSend();
    } catch {
      // The caller shows the failure; this row only returns to ready.
    } finally {
      setSending(false);
    }
  }

  return (
    <footer
      className={cn(
        "flex flex-wrap items-center gap-related border-t border-line-subtle px-group py-group",
      )}
    >
      <Tooltip content="Removes every address. Can't be undone.">
        <Button
          variant="ghost"
          icon={<Trash2 />}
          onClick={onClear}
          disabled={!hasEmails || sending}
        >
          Clear list
        </Button>
      </Tooltip>

      <div aria-live="polite" className="flex min-w-0 flex-1 justify-end">
        <AnimatePresence>
          {!hasEmails && (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={motionRole.fade}
              className="text-right text-body-sm text-fg-secondary"
            >
              Add at least one email address.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-related">
        <Button onClick={onCancel} disabled={sending}>
          Cancel
        </Button>
        <Button
          variant="primary"
          icon={<Send />}
          loading={sending}
          disabled={!hasEmails}
          onClick={send}
        >
          Send invites
        </Button>
      </div>
    </footer>
  );
}
```
