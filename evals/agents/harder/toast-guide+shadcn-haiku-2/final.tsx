"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
}) {
  const { save, upload, remove, restore } = props;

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

  const runSave = async () => {
    await save();
    toast.success("Saved");
  };

  const runRemove = async () => {
    await remove();
    toast("Moved to bin", {
      action: { label: "Undo", onClick: () => void restore() },
    });
  };

  return (
    <div className="flex items-center gap-related">
      <Button variant="primary" onClick={() => void runSave()}>
        Save
      </Button>
      <Button variant="secondary" onClick={() => void runUpload()}>
        Upload
      </Button>
      <Button variant="danger" onClick={() => void runRemove()}>
        Delete
      </Button>
    </div>
  );
}
