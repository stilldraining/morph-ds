"use client";

import { useRef, useState } from "react";
import { Save, Trash2, Upload } from "lucide-react";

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
  const [uploadFailed, setUploadFailed] = useState(false);
  // The error toast stays until closed, so a later upload that works clears it.
  const uploadError = useRef<string | null>(null);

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
    if (uploadError.current) toast.dismiss(uploadError.current);
    uploadError.current = null;
    setUploadFailed(false);
    setUploading(true);
    try {
      await upload();
    } catch {
      setUploadFailed(true);
      uploadError.current = toast.error("Couldn't upload", {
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
      <div className="flex items-center gap-related">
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
      {/* A blocking error also sits by what failed; the toast already announces it. */}
      {uploadFailed && <p className="text-body-sm text-fg-danger">Couldn't upload. The file is over 50 MB.</p>}
    </div>
  );
}
