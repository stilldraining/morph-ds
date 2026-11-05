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

  const run = async (action: Action, task: () => Promise<void>) => {
    setBusy(action);
    try {
      await task();
      return true;
    } catch {
      return false;
    } finally {
      setBusy(null);
    }
  };

  const doSave = async () => {
    if (await run("save", save)) toast.success("Saved");
  };

  const doUpload = async () => {
    if (!(await run("upload", upload))) {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: doUpload },
      });
    }
  };

  const doRemove = async () => {
    if (await run("remove", remove)) {
      toast("Moved to bin", { action: { label: "Undo", onClick: restore } });
    }
  };

  return (
    <div className="flex items-center gap-related">
      <Button variant="primary" icon={<Save />} loading={busy === "save"} onClick={doSave}>
        Save
      </Button>
      <Button icon={<Upload />} loading={busy === "upload"} onClick={doUpload}>
        Upload
      </Button>
      <Button variant="ghost" icon={<Trash2 />} loading={busy === "remove"} onClick={doRemove}>
        Delete
      </Button>
    </div>
  );
}
