```tsx
"use client";

import { useId, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/cn";

export function InviteFooter(props: {
  emails: string[];
  onCancel: () => void;
  onSend: () => Promise<void>;
  onClear: () => void;
}) {
  const { emails, onCancel, onSend, onClear } = props;
  const [sending, setSending] = useState(false);
  // A ref as well as state, so a fast double click can't send twice before React re-renders.
  const sendingRef = useRef(false);
  const hintId = useId();

  const empty = emails.length === 0;
  const count = emails.length;

  async function send() {
    if (sendingRef.current || empty) return;
    sendingRef.current = true;
    setSending(true);
    try {
      await onSend();
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-related">
      {/* Decided: clearing can't be undone, so Clear list asks once more through a small menu instead of clearing on the first click. */}
      {/* Decided: Clear list is unavailable while sending, so the list can't change under a send in progress. */}
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" icon={<Trash2 />} disabled={empty || sending}>
            Clear list
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start">
          <DropdownMenuItem
            variant="danger"
            icon={<Trash2 />}
            description="This can't be undone."
            onSelect={onClear}
          >
            {count === 1 ? "Remove 1 address" : `Remove all ${count} addresses`}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* The reason sits in a flexible spacer, so it appearing or leaving never moves the buttons. */}
      <p
        id={hintId}
        aria-live="polite"
        className={cn(
          "min-w-0 flex-1 text-right text-body-sm text-fg-tertiary transition-opacity duration-150 ease-out",
          empty ? "opacity-100" : "invisible opacity-0",
        )}
      >
        {empty ? "Add at least one email address." : null}
      </p>

      {/* Decided: Cancel stays available while sending; it closes the dialog and leaves the request to finish. */}
      <Button onClick={onCancel}>Cancel</Button>
      <Button
        variant="primary"
        loading={sending}
        disabled={empty}
        aria-describedby={empty ? hintId : undefined}
        onClick={send}
      >
        Send invites
      </Button>
    </div>
  );
}
```
