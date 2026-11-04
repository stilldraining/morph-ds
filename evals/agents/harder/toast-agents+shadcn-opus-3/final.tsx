"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
}) {
  const { save, upload, remove, restore } = props;
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [removing, setRemoving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await save();
      toast.success("Saved");
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async () => {
    setUploading(true);
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: () => void handleUpload() },
      });
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async () => {
    setRemoving(true);
    try {
      await remove();
      // Moving to the bin can be undone, so it doesn't ask first.
      toast("Moved to bin", {
        action: { label: "Undo", onClick: () => void restore() },
      });
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={saving} onClick={handleSave}>
        Save
      </Button>
      <Button icon={<Upload />} loading={uploading} onClick={handleUpload}>
        Upload
      </Button>
      <Button variant="ghost" icon={<Trash2 />} loading={removing} onClick={handleRemove}>
        Delete
      </Button>
    </div>
  );
}
