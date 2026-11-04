"use client";

import * as React from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The action at the end of a member's row. Removing can't be undone, so choosing it asks
 * first: the dialog names the person, Cancel has the focus, and only the danger button
 * calls onRemove.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [open, setOpen] = React.useState(false);
  const cancel = React.useRef<HTMLButtonElement>(null);

  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Trigger
        render={
          <Button variant="ghost" size="xs" icon={<UserMinus />} aria-label={`Remove ${name}`}>
            Remove
          </Button>
        }
      />
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-popover bg-black/50" />
        <AlertDialog.Popup
          initialFocus={cancel}
          className="fixed top-1/2 left-1/2 z-popover flex w-full max-w-inspector -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-card bg-surface-4 p-6 text-fg-default shadow-level-4 outline outline-1 -outline-offset-1 outline-line-subtle"
        >
          <div className="flex flex-col gap-2">
            <AlertDialog.Title className="text-heading-sm">Remove {name}?</AlertDialog.Title>
            <AlertDialog.Description className="text-body-sm text-fg-secondary">
              {name} will lose access to the team. This can&apos;t be undone.
            </AlertDialog.Description>
          </div>
          <div className="flex justify-end gap-2">
            <Button ref={cancel} variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                onRemove();
                setOpen(false);
              }}
            >
              Remove {name}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
