"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type SaveBarProps = {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
};

export function SaveBar({ save, upload, remove, restore }: SaveBarProps) {
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [uploadFailed, setUploadFailed] = useState(false);

  const onSave = async () => {
    setSaving(true);
    try {
      await save();
      toast.success("Saved");
    } finally {
      setSaving(false);
    }
  };

  const onUpload = async () => {
    setUploading(true);
    setUploadFailed(false);
    try {
      await upload();
    } catch {
      setUploadFailed(true);
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: () => void onUpload() },
      });
    } finally {
      setUploading(false);
    }
  };

  const onRemove = async () => {
    setRemoving(true);
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: () => void restore() } });
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div className="flex flex-col gap-related">
      <div role="group" aria-label="File actions" className="flex items-center gap-related">
        <Button variant="primary" icon={<Save />} loading={saving} onClick={onSave}>
          Save
        </Button>
        <Button icon={<Upload />} loading={uploading} onClick={onUpload}>
          Upload
        </Button>
        <Button variant="ghost" icon={<Trash2 />} loading={removing} onClick={onRemove}>
          Delete
        </Button>
      </div>
      {/* The toast leaves once closed; the failure stays by the button that failed. The toast already announces it. */}
      {uploadFailed && <p className="text-body-sm text-fg-danger">Couldn't upload: the file is over 50 MB.</p>}
    </div>
  );
}
