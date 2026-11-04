```tsx
"use client";

import type { LucideIcon } from "lucide-react";
import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = {
  id: QuickActionId;
  label: string;
  icon: LucideIcon;
};

const QUICK_ACTIONS: readonly QuickAction[] = [
  { id: "new-file", label: "New file", icon: FilePlus },
  { id: "upload", label: "Upload", icon: Upload },
  { id: "share", label: "Share", icon: Share2 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;

  return (
    // Decided: a plain flex row with a toolbar role; the gap uses Tailwind's spacing scale (gap-2).
    <div role="toolbar" aria-label="Quick actions" className={cn("flex flex-wrap items-center gap-2")}>
      {QUICK_ACTIONS.map(({ id, label, icon: Icon }) => (
        // Decided: "quiet" maps to the Button's ghost variant at its default size; the icon is a child before the text and the Button sizes it.
        <Button key={id} type="button" variant="ghost" onClick={() => onAction(id)}>
          <Icon aria-hidden="true" />
          {label}
        </Button>
      ))}
    </div>
  );
}
```
