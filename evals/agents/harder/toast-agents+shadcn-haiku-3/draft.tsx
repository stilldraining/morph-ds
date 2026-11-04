"use client";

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
  async function handleSave() {
    await save();
    toast.success("Saved");
  }

  async function handleUpload() {
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: handleUpload },
      });
    }
  }

  async function handleDelete() {
    await remove();
    toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
  }

  return (
    <div role="group" aria-label="File actions" className="flex gap-related">
      <Button variant="primary" onClick={handleSave}>
        Save
      </Button>
      <Button onClick={handleUpload}>Upload</Button>
      <Button variant="danger" onClick={handleDelete}>
        Delete
      </Button>
    </div>
  );
}
