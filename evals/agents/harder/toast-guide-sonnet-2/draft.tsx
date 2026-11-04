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
  const runUpload = async () => {
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: runUpload },
      });
    }
  };

  return (
    <div className="flex items-center gap-related">
      <Button
        onClick={async () => {
          await save();
          toast.success("Saved");
        }}
      >
        Save
      </Button>
      <Button onClick={runUpload}>Upload</Button>
      <Button
        onClick={async () => {
          await remove();
          toast("Moved to bin", { action: { label: "Undo", onClick: () => void restore() } });
        }}
      >
        Delete
      </Button>
    </div>
  );
}
