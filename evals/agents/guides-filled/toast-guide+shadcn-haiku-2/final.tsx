"use client";

import { Save, Trash2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const { save, upload, remove, restore } = props;

  const saveNow = async () => {
    await save();
    toast.success("Saved");
  };

  const uploadNow = async () => {
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", { description: "The file is over 50 MB.", action: { label: "Try again", onClick: uploadNow } });
    }
  };

  const removeNow = async () => {
    await remove();
    toast("Moved to bin", { action: { label: "Undo", onClick: () => restore() } });
  };

  return (
    <div className="flex gap-related">
      <Button variant="primary" icon={<Save />} onClick={saveNow}>
        Save
      </Button>
      <Button icon={<Upload />} onClick={uploadNow}>
        Upload
      </Button>
      <Button variant="ghost" icon={<Trash2 />} onClick={removeNow}>
        Delete
      </Button>
    </div>
  );
}
