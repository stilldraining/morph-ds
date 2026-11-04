"use client";

import * as React from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { AnimatePresence, motion } from "motion/react";

import { motionRole } from "@/lib/motion";
import { Button } from "@/components/ui/button";

/**
 * The action at the end of a member's row. Removing can't be undone, so the button only
 * opens a confirmation; onRemove runs when that is confirmed. Focus starts on Cancel, so
 * a stray Enter keeps the member.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [open, setOpen] = React.useState(false);
  const cancel = React.useRef<HTMLButtonElement>(null);

  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Trigger
        render={
          <Button variant="ghost" size="xs" aria-label={`Remove ${name}`}>
            Remove
          </Button>
        }
      />
      <AnimatePresence>
        {open && (
          <AlertDialog.Portal keepMounted>
            <AlertDialog.Backdrop render={<motion.div {...motionRole.scrim} />} className="fixed inset-0 z-overlay bg-scrim" />
            <div className="pointer-events-none fixed inset-0 z-overlay grid place-items-center p-4">
              <AlertDialog.Popup
                initialFocus={cancel}
                render={<motion.div {...motionRole.overlay} />}
                className="pointer-events-auto flex w-form max-w-full flex-col gap-group rounded-overlay bg-surface-1 p-6 text-fg-default shadow-level-3 outline outline-1 -outline-offset-1 outline-line-subtle"
              >
                <div className="flex flex-col gap-1">
                  <AlertDialog.Title className="text-heading-md text-fg-default">Remove {name}?</AlertDialog.Title>
                  <AlertDialog.Description className="text-body-sm text-fg-secondary">
                    {name} will lose access to the team. This can&rsquo;t be undone.
                  </AlertDialog.Description>
                </div>
                <div className="flex justify-end gap-related">
                  <AlertDialog.Close
                    render={
                      <Button ref={cancel} variant="secondary">
                        Cancel
                      </Button>
                    }
                  />
                  <Button
                    variant="danger"
                    onClick={() => {
                      setOpen(false);
                      onRemove();
                    }}
                  >
                    Remove member
                  </Button>
                </div>
              </AlertDialog.Popup>
            </div>
          </AlertDialog.Portal>
        )}
      </AnimatePresence>
    </AlertDialog.Root>
  );
}
