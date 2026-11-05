"use client";

import { Trash2, Upload as UploadIcon, Save } from "lucide-react";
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
  const [deleting, setDeleting] = useState(false);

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
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: runUpload },
      });
    } finally {
      setUploading(false);
    }
  };

  const runRemove = async () => {
    setDeleting(true);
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
      setDeleting(false);
    }
  };

  return (
    <div className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={saving} onClick={runSave}>
        Save
      </Button>
      <Button icon={<UploadIcon />} loading={uploading} onClick={runUpload}>
        Upload
      </Button>
      <Button variant="danger" icon={<Trash2 />} loading={deleting} onClick={runRemove}>
        Delete
      </Button>
    </div>
  );
}
