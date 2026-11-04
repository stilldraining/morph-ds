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

const actions: readonly QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  // Settings calls onAction like the rest, as asked; if all it does is open a page, it should become a link (href) instead.
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    // A labelled group that wraps on narrow screens; not role="toolbar", which would promise arrow-key focus this row doesn't have.
    <div role="group" aria-label="Quick actions" className="flex flex-wrap gap-related">
      {actions.map((action) => (
        // Quiet is the ghost variant; the size stays the default (md), as this is a row of actions, not a dense toolbar.
        <Button key={action.id} variant="ghost" icon={action.icon} onClick={() => props.onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
