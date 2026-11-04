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
          <AlertDialog.Backdrop className="fixed inset-0 bg-black/40" />
          <AlertDialog.Popup className="fixed top-1/2 left-1/2 flex w-96 max-w-[calc(100vw-3rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 border border-line-default bg-lift p-4 text-fg-default">
            <div className="flex flex-col gap-1">
              <AlertDialog.Title className="text-label-lg">Remove {props.name}?</AlertDialog.Title>
              <AlertDialog.Description className="text-body-sm text-fg-secondary">
                They will lose access to this workspace. You can’t undo this action.
              </AlertDialog.Description>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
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
