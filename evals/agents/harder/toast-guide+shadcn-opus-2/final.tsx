"use client";

import { useState } from "react";
import { Save, Trash2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Busy = "save" | "upload" | "remove" | null;

export function SaveBar(props: {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
}) {
  const { save, upload, remove, restore } = props;
  const [busy, setBusy] = useState<Busy>(null);
  const [uploadFailed, setUploadFailed] = useState(false);

  const onSave = async () => {
    setBusy("save");
    try {
      await save();
      toast.success("Saved");
    } finally {
      setBusy(null);
    }
  };

  const onUpload = async () => {
    setBusy("upload");
    setUploadFailed(false);
    try {
      await upload();
    } catch {
      // A blocking error sits by the thing that failed too, not only in the toast.
      setUploadFailed(true);
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: () => void onUpload() },
      });
    } finally {
      setBusy(null);
    }
  };

  const onRemove = async () => {
    setBusy("remove");
    try {
      await remove();
      // Moving to the bin can be undone, so it doesn't ask first.
      toast("Moved to bin", {
        action: { label: "Undo", onClick: () => void restore() },
      });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="flex flex-col gap-related">
      <div role="group" aria-label="File actions" className="flex items-center gap-related">
        <Button variant="primary" icon={<Save />} loading={busy === "save"} onClick={onSave}>
          Save
        </Button>
        <Button icon={<Upload />} loading={busy === "upload"} onClick={onUpload}>
          Upload
        </Button>
        <Button variant="ghost" icon={<Trash2 />} loading={busy === "remove"} onClick={onRemove}>
          Delete
        </Button>
      </div>
      {uploadFailed && <p className="text-body-sm text-fg-danger">Couldn&apos;t upload: the file is over 50 MB.</p>}
    </div>
  );
}
