"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Removing a member can't be undone, so the row's action asks first and only calls onRemove on confirm. */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;

  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger
        render={<Button variant="ghost" size="xs" icon={<UserMinus />} label={`Remove ${name}`} />}
      />
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-overlay bg-scrim" />
        <AlertDialog.Viewport className="fixed inset-0 z-overlay grid place-items-center p-4">
          <AlertDialog.Popup className="w-full max-w-sm rounded-overlay bg-surface-3 p-6 shadow-level-4">
            <AlertDialog.Title className="text-heading-sm text-fg-default">Remove {name}?</AlertDialog.Title>
            <AlertDialog.Description className="mt-2 text-body-md text-fg-secondary">
              {name} will lose access to the team. This can't be undone.
            </AlertDialog.Description>
            <div className="mt-6 flex justify-end gap-2">
              <AlertDialog.Close render={<Button variant="secondary">Cancel</Button>} />
              <AlertDialog.Close render={<Button variant="danger" onClick={onRemove}>Remove member</Button>} />
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Viewport>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
