```tsx
"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = { id: QuickActionId; label: string; icon: IconElement };

const actions: QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    // Decided: a labelled group, not role="toolbar", which would promise arrow-key focus this row lacks; it wraps on narrow screens.
    <div role="group" aria-label="Quick actions" className="flex flex-wrap gap-related">
      {actions.map((action) => (
        // Decided: "quiet" is ghost, at the default size, as none of these is the view's one primary action.
        <Button key={action.id} variant="ghost" icon={action.icon} onClick={() => props.onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
