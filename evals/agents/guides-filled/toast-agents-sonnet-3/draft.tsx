"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Action = "save" | "upload" | "remove";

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
  const [busy, setBusy] = useState<Action | null>(null);

  const run = async (action: Action, work: () => Promise<void>) => {
    setBusy(action);
    try {
      await work();
    } finally {
      setBusy(null);
    }
  };

  const onSave = () =>
    run("save", async () => {
      await save();
      toast.success("Saved");
    });

  const onUpload = () =>
    run("upload", async () => {
      try {
        await upload();
      } catch {
        toast.error("Couldn't upload", {
          description: "The file is over 50 MB.",
          action: { label: "Try again", onClick: onUpload },
        });
      }
    });

  const onRemove = () =>
    run("remove", async () => {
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
    });

  return (
    <div className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={busy === "save"} onClick={onSave}>
        Save
      </Button>
      <Button icon={<Upload />} loading={busy === "upload"} onClick={onUpload}>
        Upload
      </Button>
      <Button variant="ghost" icon={<Trash2 />} loading={busy === "remove"} onClick={onRemove}>
        Delete
      </Button>
    </div>
  );
}
