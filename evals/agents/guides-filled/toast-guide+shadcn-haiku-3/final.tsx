"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Busy = "save" | "upload" | "remove" | null;

export function SaveBar({ save, upload, remove, restore }: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const [busy, setBusy] = useState<Busy>(null);

  const runSave = async () => {
    setBusy("save");
    try {
      await save();
      toast.success("Saved");
    } catch {
      toast.error("Couldn't save");
    } finally {
      setBusy(null);
    }
  };

  const runUpload = async () => {
    setBusy("upload");
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", { description: "The file is over 50 MB.", action: { label: "Try again", onClick: runUpload } });
    } finally {
      setBusy(null);
    }
  };

  const runUndo = async () => {
    try {
      await restore();
    } catch {
      toast.error("Couldn't restore");
    }
  };

  const runRemove = async () => {
    setBusy("remove");
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: runUndo } });
    } catch {
      toast.error("Couldn't move to bin");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div role="group" aria-label="Save bar" className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={busy === "save"} onClick={runSave}>
        Save
      </Button>
      <Button icon={<Upload />} loading={busy === "upload"} onClick={runUpload}>
        Upload
      </Button>
      <Button variant="ghost" icon={<Trash2 />} loading={busy === "remove"} onClick={runRemove}>
        Delete
      </Button>
    </div>
  );
}
