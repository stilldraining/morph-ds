"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Busy = "save" | "upload" | "remove" | null;

export function SaveBar(props: {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
}) {
  const { save, upload, remove, restore } = props;
  const [busy, setBusy] = React.useState<Busy>(null);

  async function doSave() {
    setBusy("save");
    try {
      await save();
      toast.success("Saved");
    } finally {
      setBusy(null);
    }
  }

  async function doUpload() {
    setBusy("upload");
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: () => void doUpload() },
      });
    } finally {
      setBusy(null);
    }
  }

  async function doRemove() {
    setBusy("remove");
    try {
      await remove();
      toast("Moved to bin", {
        action: { label: "Undo", onClick: () => void restore() },
      });
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="flex items-center gap-related">
      <Button variant="primary" loading={busy === "save"} onClick={doSave}>
        Save
      </Button>
      <Button variant="secondary" loading={busy === "upload"} onClick={doUpload}>
        Upload
      </Button>
      <Button variant="danger" loading={busy === "remove"} onClick={doRemove}>
        Delete
      </Button>
    </div>
  );
}
