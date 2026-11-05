"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const { save, upload, remove, restore } = props;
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

  const runDelete = async () => {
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
    <div className="flex gap-related">
      <Button variant="primary" loading={saving} onClick={runSave}>
        Save
      </Button>
      <Button loading={uploading} onClick={runUpload}>
        Upload
      </Button>
      <Button variant="ghost" loading={deleting} onClick={runDelete}>
        Delete
      </Button>
    </div>
  );
}
