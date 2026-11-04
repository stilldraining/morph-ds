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
          <AlertDialog.Popup className="fixed left-1/2 top-1/2 flex w-[min(90vw,24rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-related rounded-lg border border-line-default bg-lift p-4">
            <AlertDialog.Title className="text-label-lg text-fg-default">Remove {props.name}?</AlertDialog.Title>
            <AlertDialog.Description className="text-body-sm text-fg-secondary">
              {props.name} will be removed from this workspace. This can&apos;t be undone.
            </AlertDialog.Description>
            <div className="flex justify-end gap-related">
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
