"use client";

import { Save, Trash2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const { save, upload, remove, restore } = props;

  // Try again runs this same function, so a second failure shows the toast again.
  const runUpload = async () => {
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: () => void runUpload() },
      });
    }
  };

  const onSave = async () => {
    await save();
    toast.success("Saved");
  };

  const onDelete = async () => {
    await remove();
    toast("Moved to bin", { action: { label: "Undo", onClick: () => void restore() } });
  };

  return (
    <div className="flex flex-wrap items-center gap-related">
      <Button variant="primary" icon={<Save />} onClick={onSave}>
        Save
      </Button>
      <Button icon={<Upload />} onClick={runUpload}>
        Upload
      </Button>
      <Button icon={<Trash2 />} onClick={onDelete}>
        Delete
      </Button>
    </div>
  );
}
