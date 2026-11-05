"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const { save, upload, remove, restore } = props;
  const [pending, setPending] = useState<"save" | "upload" | "delete" | null>(null);

  const doSave = async () => {
    setPending("save");
    try {
      await save();
      toast.success("Saved");
    } finally {
      setPending(null);
    }
  };

  const doUpload = async () => {
    setPending("upload");
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", { description: "The file is over 50 MB.", action: { label: "Try again", onClick: doUpload } });
    } finally {
      setPending(null);
    }
  };

  const doDelete = async () => {
    setPending("delete");
    try {
      await remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
    } finally {
      setPending(null);
    }
  };

  return (
    <div className="flex gap-related">
      <Button variant="primary" icon={<Save />} loading={pending === "save"} onClick={doSave}>
        Save
      </Button>
      <Button icon={<Upload />} loading={pending === "upload"} onClick={doUpload}>
        Upload
      </Button>
      <Button variant="ghost" icon={<Trash2 />} loading={pending === "delete"} onClick={doDelete}>
        Delete
      </Button>
    </div>
  );
}
