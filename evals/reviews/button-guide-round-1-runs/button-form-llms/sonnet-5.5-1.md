```tsx
"use client";

import { useId, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { motionRole } from "@/lib/motion";

export function InviteFooter(props: {
  emails: string[];
  onCancel: () => void;
  onSend: () => Promise<void>;
  onClear: () => void;
}) {
  const { emails, onCancel, onSend, onClear } = props;
  const [sending, setSending] = useState(false);
  const sendingRef = useRef(false); // guards a second press that lands before the re-render
  const whyId = useId();
  const empty = emails.length === 0;

  async function send() {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setSending(true);
    try {
      await onSend();
    } catch {
      // Decided: showing a failed send is the caller's job (e.g. a toast); here we only free the button.
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  return (
    <div className="@container flex flex-wrap items-center justify-between gap-related">
      {/* Decided: Clear list is the danger variant (it can't be undone), kept apart at the left end, and disabled when there is nothing to clear. */}
      <Button
        variant="danger"
        icon={<Trash2 />}
        disabled={empty}
        onClick={() => onClear()}
      >
        Clear list
      </Button>

      <div className="flex flex-wrap items-center justify-end gap-related">
        {/* Decided: the reason is always visible text (not a tooltip, which never shows on touch) and is tied to Send invites with aria-describedby. */}
        <div aria-live="polite">
          <AnimatePresence initial={false}>
            {empty && (
              <motion.p
                key="why"
                id={whyId}
                className="text-caption text-fg-secondary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={motionRole.fade}
              >
                Add at least one email address.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Decided: Cancel stays usable while a send is pending, so the person is never stuck in the dialog. */}
        <Button onClick={() => onCancel()}>Cancel</Button>

        <Button
          variant="primary"
          loading={sending}
          disabled={empty}
          aria-describedby={empty ? whyId : undefined}
          onClick={send}
        >
          Send invites
        </Button>
      </div>
    </div>
  );
}
```
