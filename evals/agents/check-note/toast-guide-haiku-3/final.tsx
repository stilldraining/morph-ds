"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar({ save, upload, remove, restore }: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const [busy, setBusy] = useState<"save" | "upload" | "remove" | null>(null);

  const saveAll = async () => {
    setBusy("save");
    try {
      await save();
      toast.success("Saved");
    } finally {
      setBusy(null);
    }
  };

  // The toast's own "Try again" runs this same function, so the retry shows the busy state too.
  const uploadFile = async () => {
    setBusy("upload");
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", { description: "The file is over 50 MB.", action: { label: "Try again", onClick: uploadFile } });
    } finally {
      setBusy(null);
    }
  };

  const removeItem = async () => {
    setBusy("remove");
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div role="group" aria-label="Save bar" className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={busy === "save"} onClick={saveAll}>
        Save
      </Button>
      <Button variant="secondary" icon={<Upload />} loading={busy === "upload"} onClick={uploadFile}>
        Upload
      </Button>
      <Button variant="ghost" icon={<Trash2 />} loading={busy === "remove"} onClick={removeItem}>
        Delete
      </Button>
    </div>
  );
}
