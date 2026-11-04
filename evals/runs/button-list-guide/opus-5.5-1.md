```tsx
"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

// The ids are a closed set, so a typo in the list fails to compile; onAction still takes a string, as its signature asks.
type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = { id: QuickActionId; text: string; icon: IconElement };

const quickActions: readonly QuickAction[] = [
  { id: "new-file", text: "New file", icon: <FilePlus /> },
  { id: "upload", text: "Upload", icon: <Upload /> },
  { id: "share", text: "Share", icon: <Share2 /> },
  { id: "settings", text: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    // A labelled group, not role="toolbar" (that would promise arrow-key focus); it wraps on narrow screens rather than overflowing.
    <div role="group" aria-label="Quick actions" className="flex flex-wrap gap-related">
      {quickActions.map((action) => (
        // Quiet is the ghost variant; the size stays the default (md), since xs is for toolbars.
        <Button key={action.id} variant="ghost" icon={action.icon} onClick={() => props.onAction(action.id)}>
          {action.text}
        </Button>
      ))}
    </div>
  );
}
```
