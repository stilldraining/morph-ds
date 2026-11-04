```tsx
"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickAction = { id: "new-file" | "upload" | "share" | "settings"; text: string; icon: IconElement };

const ACTIONS: QuickAction[] = [
  { id: "new-file", text: "New file", icon: <FilePlus /> },
  { id: "upload", text: "Upload", icon: <Upload /> },
  { id: "share", text: "Share", icon: <Share2 /> },
  { id: "settings", text: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    // Decided: a labelled group, not a toolbar (no arrow-key focus here); it wraps on narrow screens.
    <div role="group" aria-label="Quick actions" className="flex flex-wrap gap-related">
      {ACTIONS.map(({ id, text, icon }) => (
        // Decided: "quiet" means the ghost variant, at the default size since none was named.
        <Button key={id} variant="ghost" icon={icon} onClick={() => props.onAction(id)}>
          {text}
        </Button>
      ))}
    </div>
  );
}
```
