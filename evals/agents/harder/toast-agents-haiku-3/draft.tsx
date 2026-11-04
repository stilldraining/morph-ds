"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const { save, upload, remove, restore } = props;
  const [busy, setBusy] = useState<"save" | "upload" | "remove" | null>(null);

  const runSave = async () => {
    setBusy("save");
    try {
      await save();
      toast.success("Saved");
    } finally {
      setBusy(null);
    }
  };

  const runUpload = async () => {
    setBusy("upload");
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: () => void runUpload() },
      });
    } finally {
      setBusy(null);
    }
  };

  const runRemove = async () => {
    setBusy("remove");
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: () => void restore() } });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div role="group" aria-label="File actions" className="flex gap-related">
      <Button variant="primary" icon={<Save />} loading={busy === "save"} onClick={() => void runSave()}>
        Save
      </Button>
      <Button variant="secondary" icon={<Upload />} loading={busy === "upload"} onClick={() => void runUpload()}>
        Upload
      </Button>
      <Button variant="ghost" icon={<Trash2 />} loading={busy === "remove"} onClick={() => void runRemove()}>
        Delete
      </Button>
    </div>
  );
}
