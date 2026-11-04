"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * The remove action at the end of a member's row. Removing can't be undone, so the first
 * press only asks; onRemove is called by the second.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [confirming, setConfirming] = React.useState(false);
  const confirmRef = React.useRef<HTMLButtonElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  // Focus follows the swap: to the confirm button when asking, back to Remove on cancel.
  const wasConfirming = React.useRef(false);
  React.useEffect(() => {
    if (confirming) confirmRef.current?.focus();
    else if (wasConfirming.current) triggerRef.current?.focus();
    wasConfirming.current = confirming;
  }, [confirming]);

  if (!confirming) {
    return (
      <Button ref={triggerRef} variant="ghost" size="xs" onClick={() => setConfirming(true)} aria-label={`Remove ${name}`}>
        Remove
      </Button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Confirm removing ${name}`}
      className="flex items-center gap-related"
      onKeyDown={(event) => {
        if (event.key === "Escape") setConfirming(false);
      }}
    >
      <span className="text-body-sm text-fg-secondary">Remove {name}? This can't be undone.</span>
      <Button variant="ghost" size="xs" onClick={() => setConfirming(false)}>
        Cancel
      </Button>
      <Button ref={confirmRef} variant="danger" size="xs" onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
