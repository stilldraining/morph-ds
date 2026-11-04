```tsx
"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickAction = {
  id: "new-file" | "upload" | "share" | "settings";
  label: string;
  icon: IconElement;
};

const ACTIONS: QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

// Decided: "quiet" means the ghost variant at the default size; a labelled group names the row for screen readers.
export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;
  return (
    <div role="group" aria-label="Quick actions" className="flex flex-wrap gap-related">
      {ACTIONS.map((action) => (
        <Button key={action.id} variant="ghost" icon={action.icon} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
