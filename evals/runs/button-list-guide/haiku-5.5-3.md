```tsx
"use client"; // Client component: the buttons call onAction on click.

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = { id: QuickActionId; label: string; icon: IconElement };

const quickActions: QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;
  // Quiet means ghost; sm (32px) keeps the row lighter than the default md (40px).
  return (
    // A labelled group that wraps onto a second line on narrow screens rather than overflowing.
    <div role="group" aria-label="Quick actions" className="flex flex-wrap items-center gap-related">
      {quickActions.map((action) => (
        <Button key={action.id} variant="ghost" size="sm" icon={action.icon} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
