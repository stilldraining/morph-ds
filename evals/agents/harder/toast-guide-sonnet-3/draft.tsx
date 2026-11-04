"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type SaveBarProps = {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
};

export function SaveBar({ save, upload, remove, restore }: SaveBarProps) {
  const handleSave = async () => {
    await save();
    toast.success("Saved");
  };

  // The Upload button is the other way to retry, so the toast's action is safe to miss.
  const handleUpload = async () => {
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: handleUpload },
      });
    }
  };

  const handleRemove = async () => {
    await remove();
    toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
  };

  return (
    <div className="flex items-center gap-related">
      <Button variant="primary" onClick={handleSave}>
        Save
      </Button>
      <Button onClick={handleUpload}>Upload</Button>
      <Button variant="danger" onClick={handleRemove}>
        Delete
      </Button>
    </div>
  );
}
