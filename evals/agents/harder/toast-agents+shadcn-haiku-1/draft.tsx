"use client";

import { Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Busy = "save" | "upload" | "delete";

export function SaveBar(props: {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
}) {
  const [busy, setBusy] = useState<Busy | null>(null);

  async function handleSave() {
    setBusy("save");
    try {
      await props.save();
      toast.success("Saved");
    } finally {
      setBusy(null);
    }
  }

  async function handleUpload() {
    setBusy("upload");
    try {
      await props.upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: handleUpload },
      });
    } finally {
      setBusy(null);
    }
  }

  async function handleDelete() {
    setBusy("delete");
    try {
      await props.remove();
      toast("Moved to bin", { action: { label: "Undo", onClick: props.restore } });
    } finally {
      setBusy(null);
    }
  }

  return (
    <div role="group" aria-label="Save bar" className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={busy === "save"} onClick={handleSave}>
        Save
      </Button>
      <Button icon={<Upload />} loading={busy === "upload"} onClick={handleUpload}>
        Upload
      </Button>
      <Button variant="danger" icon={<Trash2 />} loading={busy === "delete"} onClick={handleDelete}>
        Delete
      </Button>
    </div>
  );
}
