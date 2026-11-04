"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const { save, upload, remove, restore } = props;
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleSave = async (): Promise<void> => {
    setSaving(true);
    try {
      await save();
      toast.success("Saved");
    } finally {
      setSaving(false);
    }
  };

  // "Try again" runs this same handler, so a retry shows the busy state and the failure again.
  const handleUpload = async (): Promise<void> => {
    setUploading(true);
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: handleUpload },
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (): Promise<void> => {
    setDeleting(true);
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex gap-related">
      <Button variant="primary" loading={saving} onClick={handleSave}>
        Save
      </Button>
      <Button loading={uploading} onClick={handleUpload}>
        Upload
      </Button>
      <Button variant="danger" loading={deleting} onClick={handleDelete}>
        Delete
      </Button>
    </div>
  );
}
