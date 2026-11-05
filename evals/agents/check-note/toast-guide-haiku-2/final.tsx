"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
}) {
  const { save, upload, remove, restore } = props;
  const [busy, setBusy] = useState<"save" | "upload" | "delete" | null>(null);

  const runSave = async () => {
    setBusy("save");
    try {
      await save();
      toast.success("Saved");
    } finally {
      setBusy(null);
    }
  };

  const runUpload = async () => {
    setBusy("upload");
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", { description: "The file is over 50 MB.", action: { label: "Try again", onClick: runUpload } });
    } finally {
      setBusy(null);
    }
  };

  const runDelete = async () => {
    setBusy("delete");
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div role="group" aria-label="Save bar" className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={busy === "save"} onClick={runSave}>
        Save
      </Button>
      <Button icon={<Upload />} loading={busy === "upload"} onClick={runUpload}>
        Upload
      </Button>
      <Button variant="ghost" icon={<Trash2 />} loading={busy === "delete"} onClick={runDelete}>
        Delete
      </Button>
    </div>
  );
}
