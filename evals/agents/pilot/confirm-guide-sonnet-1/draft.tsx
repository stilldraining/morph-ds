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

  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger
        render={<Button variant="ghost" size="xs" icon={<UserMinus />} label={`Remove ${name}`} />}
      />
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-overlay bg-scrim transition-opacity duration-200 ease-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <AlertDialog.Viewport className="fixed inset-0 z-overlay grid place-items-center px-gutter py-group">
          <AlertDialog.Popup className="flex w-full max-w-form flex-col gap-group rounded-overlay border border-line-subtle bg-surface-3 p-section shadow-level-4 transition-[opacity,scale] duration-200 ease-out data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
            <div className="flex flex-col gap-related">
              <AlertDialog.Title className="text-heading-md text-fg-default">Remove {name}?</AlertDialog.Title>
              <AlertDialog.Description className="text-body-md text-fg-secondary">
                {name} will lose access to the team. This can't be undone.
              </AlertDialog.Description>
            </div>
            <div className="flex flex-wrap justify-end gap-related">
              <AlertDialog.Close render={<Button variant="secondary" />}>Cancel</AlertDialog.Close>
              <AlertDialog.Close render={<Button variant="danger" onClick={onRemove} />}>Remove member</AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Viewport>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
