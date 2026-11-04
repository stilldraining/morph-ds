"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const { save, upload, remove, restore } = props;
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleSave = async () => {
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
        action: { label: "Try again", onClick: () => void runUpload() },
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: () => void restore() } });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex gap-related">
      <Button variant="primary" loading={saving} onClick={() => void handleSave()}>
        Save
      </Button>
      <Button variant="secondary" loading={uploading} onClick={() => void runUpload()}>
        Upload
      </Button>
      <Button variant="danger" loading={deleting} onClick={() => void handleDelete()}>
        Delete
      </Button>
    </div>
  );
}
