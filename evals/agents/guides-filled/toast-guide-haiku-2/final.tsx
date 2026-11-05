"use client";

import * as React from "react";
import { Save, Trash2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Pending = "save" | "upload" | "delete" | null;

/**
 * Save, Upload and Delete. Each shows its own spinner while it runs, so a second click
 * on the same action can't start it twice. The outcome is reported with toast(), which
 * <Toaster /> in the root layout shows.
 */
export function SaveBar({ save, upload, remove, restore }: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const [pending, setPending] = React.useState<Pending>(null);

  const doSave = async () => {
    setPending("save");
    try {
      await save();
      toast.success("Saved");
    } finally {
      setPending(null);
    }
  };

  // Also the "Try again" action, so a retry that fails shows the same error again.
  const doUpload = async () => {
    setPending("upload");
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: doUpload },
      });
    } finally {
      setPending(null);
    }
  };

  const doDelete = async () => {
    setPending("delete");
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
    } finally {
      setPending(null);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button variant="primary" icon={<Save />} loading={pending === "save"} onClick={doSave}>
        Save
      </Button>
      <Button variant="secondary" icon={<Upload />} loading={pending === "upload"} onClick={doUpload}>
        Upload
      </Button>
      <Button variant="danger" icon={<Trash2 />} loading={pending === "delete"} onClick={doDelete}>
        Delete
      </Button>
    </div>
  );
}
