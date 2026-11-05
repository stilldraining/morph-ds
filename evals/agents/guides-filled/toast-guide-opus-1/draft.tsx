"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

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
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadFailed, setUploadFailed] = useState(false);
  const [removing, setRemoving] = useState(false);

  const runSave = async () => {
    setSaving(true);
    try {
      await save();
      toast.success("Saved");
    } finally {
      setSaving(false);
    }
  };

  const runUpload = async () => {
    setUploading(true);
    setUploadFailed(false);
    try {
      await upload();
    } catch {
      // A blocking error also stays by the thing that failed, not only in the toast.
      setUploadFailed(true);
      toast.error("Couldn't upload", { description: "The file is over 50 MB.", action: { label: "Try again", onClick: runUpload } });
    } finally {
      setUploading(false);
    }
  };

  // Moving to the bin can be undone, so it doesn't ask first.
  const runRemove = async () => {
    setRemoving(true);
    try {
      await remove();
      const id = toast("Moved to bin", {
        action: {
          label: "Undo",
          onClick: async () => {
            toast.dismiss(id);
            await restore();
          },
        },
      });
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div className="flex flex-col gap-related">
      <div role="group" aria-label="File actions" className="flex items-center gap-related">
        <Button variant="primary" icon={<Save />} loading={saving} onClick={runSave}>
          Save
        </Button>
        <Button icon={<Upload />} loading={uploading} onClick={runUpload}>
          Upload
        </Button>
        <Button variant="ghost" icon={<Trash2 />} loading={removing} onClick={runRemove}>
          Delete
        </Button>
      </div>
      {uploadFailed && <p className="text-body-sm text-fg-danger">Couldn't upload: the file is over 50 MB.</p>}
    </div>
  );
}
