"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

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
  // An upload that fails blocks the task, so it's said by the button too, not only in the toast.
  const [uploadFailed, setUploadFailed] = useState(false);

  const run = async (which: Exclude<Busy, null>, task: () => Promise<void>) => {
    setBusy(which);
    try {
      await task();
    } finally {
      setBusy(null);
    }
  };

  const runSave = () => run("save", async () => {
    await save();
    toast.success("Saved");
  });

  const runUpload = () => run("upload", async () => {
    setUploadFailed(false);
    try {
      await upload();
    } catch {
      setUploadFailed(true);
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: () => void runUpload() },
      });
    }
  });

  const runRemove = () => run("remove", async () => {
    await remove();
    toast("Moved to bin", {
      action: { label: "Undo", onClick: () => void restore() },
    });
  });

  return (
    <div className="flex flex-col gap-related">
      <div role="group" aria-label="File actions" className="flex items-center gap-related">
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
      {uploadFailed && <p className="text-body-sm text-fg-danger">Couldn't upload: the file is over 50 MB.</p>}
    </div>
  );
}
