"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

type RemoveMemberProps = {
  /** The member's name, shown in the confirmation and read out by screen readers. */
  name: string;
  /** Takes the member off the team. Called only once the removal is confirmed. */
  onRemove: () => void;
};

/**
 * The remove action at the end of a member's row. Removing can't be undone, so the first
 * press asks in place, in the row, and only the second calls onRemove. Focus lands on
 * Cancel, so a stray Enter doesn't remove anyone; Escape or Cancel puts the row back.
 */
export function RemoveMember({ name, onRemove }: RemoveMemberProps) {
  const [confirming, setConfirming] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const cancelRef = React.useRef<HTMLButtonElement>(null);
  // Focus follows the swap only after a press, not when the row first mounts.
  const moved = React.useRef(false);

  React.useEffect(() => {
    if (!moved.current) return;
    (confirming ? cancelRef : triggerRef).current?.focus();
  }, [confirming]);

  const ask = () => {
    moved.current = true;
    setConfirming(true);
  };
  const cancel = () => {
    moved.current = true;
    setConfirming(false);
  };

  if (!confirming) {
    return (
      <Button ref={triggerRef} variant="ghost" size="sm" aria-label={`Remove ${name}`} onClick={ask}>
        Remove
      </Button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Remove ${name} from the team`}
      className="flex items-center gap-2"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          cancel();
        }
      }}
    >
      <p className="min-w-0 truncate text-body-sm text-fg-secondary">
        Remove <span className="text-fg-default">{name}</span>? This can't be undone.
      </p>
      <Button ref={cancelRef} variant="ghost" size="sm" onClick={cancel}>
        Cancel
      </Button>
      <Button variant="danger" size="sm" aria-label={`Remove ${name}`} onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
