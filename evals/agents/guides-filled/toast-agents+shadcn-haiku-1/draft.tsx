"use client";

import { Save, Trash2, Upload } from "lucide-react";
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
      toast.error("Couldn't upload", { description: "The file is over 50 MB.", action: { label: "Try again", onClick: runUpload } });
    } finally {
      setUploading(false);
    }
  };

  const runDelete = async () => {
    setDeleting(true);
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div role="group" aria-label="File actions" className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={saving} onClick={runSave}>
        Save
      </Button>
      <Button variant="secondary" icon={<Upload />} loading={uploading} onClick={runUpload}>
        Upload
      </Button>
      <Button variant="danger" icon={<Trash2 />} loading={deleting} onClick={runDelete}>
        Delete
      </Button>
    </div>
  );
}
