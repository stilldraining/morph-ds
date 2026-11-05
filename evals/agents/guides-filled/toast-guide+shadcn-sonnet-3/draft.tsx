"use client";

import { Save, Trash2, Upload } from "lucide-react";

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
    <div className="flex gap-related">
      <Button
        variant="primary"
        icon={<Save />}
        onClick={async () => {
          await save();
          toast.success("Saved");
        }}
      >
        Save
      </Button>
      <Button icon={<Upload />} onClick={runUpload}>
        Upload
      </Button>
      <Button
        variant="danger"
        icon={<Trash2 />}
        onClick={async () => {
          await remove();
          const id = toast("Moved to bin", {
            action: {
              label: "Undo",
              onClick: async () => {
                toast.dismiss(id);
                await restore();
              },
            },
          });
        }}
      >
        Delete
      </Button>
    </div>
  );
}
