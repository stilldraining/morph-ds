"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Busy = "save" | "upload" | "remove" | null;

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
  const [busy, setBusy] = useState<Busy>(null);

  async function runUpload() {
    try {
      await upload();
    } catch {
      toast.error("Couldn't upload", {
        description: "The file is over 50 MB.",
        action: { label: "Try again", onClick: () => void runUpload() },
      });
    }
  }

  async function run(name: Exclude<Busy, null>, task: () => Promise<void>) {
    setBusy(name);
    try {
      await task();
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="flex items-center gap-related">
      <Button
        variant="primary"
        loading={busy === "save"}
        onClick={() =>
          run("save", async () => {
            await save();
            toast.success("Saved");
          })
        }
      >
        Save
      </Button>
      <Button loading={busy === "upload"} onClick={() => run("upload", runUpload)}>
        Upload
      </Button>
      <Button
        variant="danger"
        loading={busy === "remove"}
        onClick={() =>
          run("remove", async () => {
            await remove();
            toast("Moved to bin", { action: { label: "Undo", onClick: () => void restore() } });
          })
        }
      >
        Delete
      </Button>
    </div>
  );
}
