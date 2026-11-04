"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/**
 * The action at the end of a member's row. Removing can't be undone, so the first press
 * only asks: the button is replaced in place by "Cancel" and a danger "Remove", and
 * onRemove runs only on the second. Focus lands on Cancel, so a stray Enter is safe; Esc
 * cancels and returns focus to the first button.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [confirming, setConfirming] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const cancel = React.useRef<HTMLButtonElement>(null);
  const restoreFocus = React.useRef(false);

  React.useEffect(() => {
    if (confirming) cancel.current?.focus();
    else if (restoreFocus.current) {
      restoreFocus.current = false;
      trigger.current?.focus();
    }
  }, [confirming]);

  const back = () => {
    restoreFocus.current = true;
    setConfirming(false);
  };

  if (!confirming) {
    return (
      <Button ref={trigger} variant="ghost" size="xs" aria-label={`Remove ${name}`} onClick={() => setConfirming(true)}>
        Remove
      </Button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Remove ${name} from the team? This can't be undone.`}
      className="flex items-center gap-1"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          back();
        }
      }}
    >
      <Button ref={cancel} variant="secondary" size="xs" onClick={back}>
        Cancel
      </Button>
      <Button variant="danger" size="xs" aria-label={`Confirm removing ${name}`} onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}
