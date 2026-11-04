```tsx
"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type ActionId = "new-file" | "upload" | "share" | "settings";

// Kept outside the component so the list is defined once, not rebuilt on every render.
const ACTIONS: { id: ActionId; label: string; icon: IconElement }[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

// Decided: ghost buttons for quiet actions, the default md size, and wrapping on narrow screens.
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
