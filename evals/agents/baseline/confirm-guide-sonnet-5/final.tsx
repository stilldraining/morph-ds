"use client";

import * as React from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The remove action at the end of a member's row. Removing can't be undone, so the
 * button only opens a confirmation; onRemove runs when that is confirmed.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [open, setOpen] = React.useState(false);

  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Trigger render={<Button variant="ghost" size="xs" icon={<UserMinus />} label={`Remove ${name}`} />} />
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-overlay bg-black/50" />
        <AlertDialog.Popup className="fixed top-1/2 left-1/2 z-overlay flex w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-overlay border border-line-default bg-lift p-6 shadow-level">
          <div className="flex flex-col gap-2">
            <AlertDialog.Title className="text-heading-sm text-fg-default">Remove {name} from the team?</AlertDialog.Title>
            <AlertDialog.Description className="text-body-md text-fg-secondary">
              {name} will lose access to the team. This can't be undone.
            </AlertDialog.Description>
          </div>
          <div className="flex justify-end gap-2">
            <AlertDialog.Close render={<Button variant="secondary">Cancel</Button>} />
            <Button
              variant="danger"
              onClick={() => {
                setOpen(false);
                onRemove();
              }}
            >
              Remove
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
