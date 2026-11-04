```tsx
"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

// The four ids the parent receives, kept as a union so the list below is checked against it.
type ActionId = "new-file" | "upload" | "share" | "settings";

// Decision: the list lives outside the component, typed, with labels as the task names them.
const actions: { id: ActionId; label: string; icon: IconElement }[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

// Decision: ghost buttons at sm keep the row quiet; the row wraps on narrow screens rather than overflowing.
export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;
  return (
    <div className="flex flex-wrap items-center gap-related">
      {actions.map((action) => (
        <Button key={action.id} variant="ghost" size="sm" icon={action.icon} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
