```tsx
"use client"; // Clicks call onAction, so this component runs in the browser.

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type ActionId = "new-file" | "upload" | "share" | "settings";

// Built once, outside the component. Each id is what onAction receives.
const actions: { id: ActionId; label: string; icon: IconElement }[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;
  // Ghost and small keep the row quiet; flex-wrap lets it wrap on narrow screens instead of overflowing.
  // A labelled group named "Quick actions" (the brief gives no name), not a toolbar, which would promise arrow-key focus.
  return (
    <div role="group" aria-label="Quick actions" className="flex flex-wrap items-center gap-related">
      {actions.map((action) => (
        <Button key={action.id} variant="ghost" size="sm" icon={action.icon} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
```
