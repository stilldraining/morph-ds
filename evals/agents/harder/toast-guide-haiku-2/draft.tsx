"use client";

import * as React from "react";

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
  const [saving, setSaving] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);

  const doSave = async () => {
    setSaving(true);
    try {
      await save();
      toast.success("Saved");
    } finally {
      setSaving(false);
    }
  };

  // "Try again" runs this same function, so a retry that fails again shows the error again.
  const doUpload = async () => {
    setUploading(true);
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: doUpload },
      });
    } finally {
      setUploading(false);
    }
  };

  const doRemove = async () => {
    setDeleting(true);
    try {
      await remove();
      toast("Moved to bin", {
        action: { label: "Undo", onClick: () => void restore() },
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div role="group" aria-label="File actions" className="flex items-center gap-related">
      <Button variant="primary" loading={saving} onClick={doSave}>
        Save
      </Button>
      <Button variant="secondary" loading={uploading} onClick={doUpload}>
        Upload
      </Button>
      <Button variant="danger" loading={deleting} onClick={doRemove}>
        Delete
      </Button>
    </div>
  );
}
