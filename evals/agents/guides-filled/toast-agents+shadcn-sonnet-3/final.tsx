"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Busy = "save" | "upload" | "remove" | null;

export function SaveBar({
  save,
  upload,
  remove,
  restore,
}: {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
}) {
  const [busy, setBusy] = useState<Busy>(null);

  const doSave = async () => {
    setBusy("save");
    try {
      await save();
      toast.success("Saved");
    } finally {
      setBusy(null);
    }
  };

  const doUpload = async () => {
    setBusy("upload");
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: doUpload },
      });
    } finally {
      setBusy(null);
    }
  };

  const doRemove = async () => {
    setBusy("remove");
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="flex items-center gap-related">
      <Button loading={busy === "save"} onClick={doSave}>
        Save
      </Button>
      <Button loading={busy === "upload"} onClick={doUpload}>
        Upload
      </Button>
      <Button loading={busy === "remove"} onClick={doRemove}>
        Delete
      </Button>
    </div>
  );
}
