"use client";

import { useState } from "react";
import { Save, Trash2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type SaveBarProps = {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
};

type Busy = "save" | "upload" | "remove" | null;

export function SaveBar({ save, upload, remove, restore }: SaveBarProps) {
  const [busy, setBusy] = useState<Busy>(null);
  const [uploadFailed, setUploadFailed] = useState(false);

  const run = async (which: Exclude<Busy, null>, task: () => Promise<void>) => {
    setBusy(which);
    try {
      await task();
      return true;
    } catch {
      return false;
    } finally {
      setBusy(null);
    }
  };

  const onSave = async () => {
    if (await run("save", save)) toast.success("Saved");
  };

  const onUpload = async () => {
    setUploadFailed(false);
    if (await run("upload", upload)) return;
    setUploadFailed(true);
    toast.error("Couldn't upload", {
      description: "The file is over 50 MB.",
      action: { label: "Try again", onClick: onUpload },
    });
  };

  const onRemove = async () => {
    if (await run("remove", remove)) {
      toast("Moved to bin", { action: { label: "Undo", onClick: () => void restore() } });
    }
  };

  return (
    <div className="flex flex-col gap-related">
      <div className="flex items-center gap-related">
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
      {/* A failed upload is also said by the bar itself, not only in the toast. */}
      {uploadFailed && <p className="text-body-sm text-fg-danger">Couldn't upload. The file is over 50 MB.</p>}
    </div>
  );
}
