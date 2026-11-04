"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Props = {
  save: () => Promise<void>;
  upload: () => Promise<void>;
  remove: () => Promise<void>;
  restore: () => Promise<void>;
};

export function SaveBar({ save, upload, remove, restore }: Props) {
  const [busy, setBusy] = useState<"save" | "upload" | "remove" | null>(null);

  async function run(which: "save" | "upload" | "remove", task: () => Promise<void>) {
    setBusy(which);
    try {
      await task();
      return true;
    } catch {
      return false;
    } finally {
      setBusy(null);
    }
  }

  async function doUpload() {
    const ok = await run("upload", upload);
    if (!ok) {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: doUpload },
      });
    }
  }

  async function doSave() {
    if (await run("save", save)) toast.success("Saved");
  }

  async function doRemove() {
    if (await run("remove", remove)) {
      toast("Moved to bin", { action: { label: "Undo", onClick: () => void restore() } });
    }
  }

  return (
    <div className="flex items-center gap-related">
      <Button loading={busy === "save"} onClick={doSave}>
        Save
      </Button>
      <Button loading={busy === "upload"} onClick={doUpload}>
        Upload
      </Button>
      <Button variant="danger" loading={busy === "remove"} onClick={doRemove}>
        Delete
      </Button>
    </div>
  );
}
