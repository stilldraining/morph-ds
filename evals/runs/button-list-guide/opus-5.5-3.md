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

const quickActions: readonly QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    // A labelled group, not a toolbar: role="toolbar" would promise arrow-key focus, which this row doesn't have. It wraps on narrow screens.
    <div role="group" aria-label="Quick actions" className="flex flex-wrap gap-related">
      {/* "Quiet" is the ghost variant, at the default size (md). */}
      {quickActions.map((action) => (
        <Button key={action.id} variant="ghost" icon={action.icon} onClick={() => props.onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
