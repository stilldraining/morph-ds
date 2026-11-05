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

  const handleDelete = async () => {
    await remove();
    toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
  };

  return (
    <div className="flex items-center gap-2">
      <Button onClick={handleSave}>Save</Button>
      <Button onClick={handleUpload}>Upload</Button>
      <Button onClick={handleDelete}>Delete</Button>
    </div>
  );
}
