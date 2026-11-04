```tsx
"use client"; // It creates click handlers for Button, so it runs in the browser.

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickAction = {
  id: "new-file" | "upload" | "share" | "settings";
  label: string;
  icon: IconElement;
};

const actions: QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;
  // No motion of its own: each Button animates itself on press and hover.
  return (
    // A labelled group, not a toolbar, since the row has no arrow-key focus.
    <div role="group" aria-label="Quick actions" className="flex flex-wrap gap-related">
      {actions.map((action) => (
        // Size sm for a compact row; it wraps onto a second line on narrow screens.
        <Button key={action.id} variant="ghost" size="sm" icon={action.icon} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
