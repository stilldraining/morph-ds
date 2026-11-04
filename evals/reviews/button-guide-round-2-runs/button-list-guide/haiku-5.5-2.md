```tsx
"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

// Kept outside the component so the list is built once, not on every render.
const quickActions: { id: QuickActionId; label: string; icon: IconElement }[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

// Decided: ghost buttons keep the row quiet, at the default md size. Each button is named by its text, so no label prop is needed.
export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;
  return (
    <div role="group" aria-label="Quick actions" className="flex flex-wrap gap-related">
      {quickActions.map((action) => (
        <Button key={action.id} variant="ghost" icon={action.icon} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
