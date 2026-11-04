"use client";

import * as React from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function MemberRow(props: { name: string; role: string; onRemove: () => void }) {
  const [confirming, setConfirming] = React.useState(false);

  return (
    <div className="flex items-center justify-between gap-related py-2">
      <div className="flex flex-col">
        <span className="text-label-md text-fg-default">{props.name}</span>
        <span className="text-body-sm text-fg-secondary">{props.role}</span>
      </div>
      <Button variant="ghost" icon={<UserMinus />} onClick={() => setConfirming(true)}>
        Remove
      </Button>
      <AlertDialog.Root open={confirming} onOpenChange={setConfirming}>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop className="fixed inset-0 bg-surface-recess/60" />
          <AlertDialog.Popup className="fixed top-1/2 left-1/2 flex w-full max-w-form -translate-x-1/2 -translate-y-1/2 flex-col gap-group rounded-overlay border border-line-default bg-surface-3 p-gutter">
            <AlertDialog.Title className="text-heading-sm text-fg-default">Remove {props.name}?</AlertDialog.Title>
            <AlertDialog.Description className="text-body-md text-fg-secondary">
              {props.name} will lose access to this workspace. This can't be undone.
            </AlertDialog.Description>
            <div className="flex justify-end gap-related">
              <Button variant="secondary" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                icon={<UserMinus />}
                onClick={() => {
                  setConfirming(false);
                  props.onRemove();
                }}
              >
                Remove
              </Button>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </div>
  );
}
