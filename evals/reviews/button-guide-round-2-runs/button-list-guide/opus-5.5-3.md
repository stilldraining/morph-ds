```tsx
"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = {
  id: QuickActionId;
  label: string;
  icon: IconElement;
};

const QUICK_ACTIONS: readonly QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;
  return (
    // Decided: a labelled group, not role="toolbar", since the row has no arrow-key focus; it wraps on narrow screens.
    <div role="group" aria-label="Quick actions" className="flex flex-wrap gap-related">
      {QUICK_ACTIONS.map((action) => (
        // Decided: "quiet" means the ghost variant at the default md size.
        <Button key={action.id} variant="ghost" icon={action.icon} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
