"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type SaveBarProps = {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
};

export function SaveBar({ save, upload, remove, restore }: SaveBarProps) {
  const [busy, setBusy] = useState<"save" | "upload" | "remove" | null>(null);

  const handleSave = async () => {
    setBusy("save");
    try {
      await save();
      toast.success("Saved");
    } finally {
      setBusy(null);
    }
  };

  const handleUpload = async () => {
    setBusy("upload");
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: () => void handleUpload() },
      });
    } finally {
      setBusy(null);
    }
  };

  const handleRemove = async () => {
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
      <Button variant="primary" loading={busy === "save"} onClick={handleSave}>
        Save
      </Button>
      <Button loading={busy === "upload"} onClick={handleUpload}>
        Upload
      </Button>
      <Button variant="danger" loading={busy === "remove"} onClick={handleRemove}>
        Delete
      </Button>
    </div>
  );
}
