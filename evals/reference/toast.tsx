"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SaveBar(props: { save: () => Promise<void>; upload: () => Promise<void>; remove: () => Promise<void>; restore: () => Promise<void> }) {
  const upload = async () => {
    try {
      await props.upload();
    } catch {
      toast.error("Couldn't upload", { description: "The file is over 50 MB.", action: { label: "Try again", onClick: upload } });
    }
  };

  return (
    <div className="flex gap-related">
      <Button
        variant="primary"
        onClick={async () => {
          await props.save();
          toast.success("Saved");
        }}
      >
        Save
      </Button>
      <Button onClick={upload}>Upload</Button>
      <Button
        variant="danger"
        onClick={async () => {
          await props.remove();
          toast("Moved to bin", { action: { label: "Undo", onClick: () => void props.restore() } });
        }}
      >
        Delete
      </Button>
    </div>
  );
}
