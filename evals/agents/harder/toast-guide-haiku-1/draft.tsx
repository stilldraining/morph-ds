"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const { save, upload, remove, restore } = props;
  const [saving, setSaving] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [removing, setRemoving] = React.useState(false);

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
    setRemoving(true);
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
    } finally {
      setRemoving(false);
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
      <Button variant="danger" loading={removing} onClick={runRemove}>
        Delete
      </Button>
    </div>
  );
}
