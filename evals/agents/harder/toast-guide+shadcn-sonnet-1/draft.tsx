"use client";

import { Trash2, Upload as UploadIcon, Save } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Props = {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
};

export function SaveBar({ save, upload, remove, restore }: Props) {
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
        action: { label: "Try again", onClick: runUpload },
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
    <div className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={busy === "save"} onClick={runSave}>
        Save
      </Button>
      <Button icon={<UploadIcon />} loading={busy === "upload"} onClick={runUpload}>
        Upload
      </Button>
      <Button variant="danger" icon={<Trash2 />} loading={busy === "remove"} onClick={runRemove}>
        Delete
      </Button>
    </div>
  );
}
