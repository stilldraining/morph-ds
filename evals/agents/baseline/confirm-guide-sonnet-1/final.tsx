"use client";

import * as React from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The action at the end of a member's row. Removing can't be undone, so the button only
 * opens a confirmation; onRemove runs when the person confirms.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;

  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger
        render={<Button variant="ghost" size="xs" icon={<UserMinus />} label={`Remove ${name}`} />}
      />
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
        <AlertDialog.Viewport className="fixed inset-0 grid place-items-center p-4">
          <AlertDialog.Popup className="w-full max-w-sm rounded-overlay border border-line-default bg-lift p-6 shadow-level">
            <AlertDialog.Title className="text-title-md text-fg-default">Remove {name}?</AlertDialog.Title>
            <AlertDialog.Description className="mt-2 text-body-md text-fg-secondary">
              {name} will be taken off the team. This can't be undone.
            </AlertDialog.Description>
            <div className="mt-6 flex justify-end gap-2">
              <AlertDialog.Close render={<Button variant="secondary">Cancel</Button>} />
              <AlertDialog.Close render={<Button variant="danger" onClick={onRemove}>Remove</Button>} />
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Viewport>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
