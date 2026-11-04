```tsx
import type { LucideIcon } from "lucide-react";
import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";

// Decision: the Button is assumed to take variant="ghost" and size="sm" (quiet and small); the docs were not available to confirm these names.
type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = {
  id: QuickActionId;
  label: string;
  icon: LucideIcon;
};

// Decision: the icon sits before the text and is hidden from assistive tech, since the label names the action.
const quickActions: QuickAction[] = [
  { id: "new-file", label: "New file", icon: FilePlus },
  { id: "upload", label: "Upload", icon: Upload },
  { id: "share", label: "Share", icon: Share2 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {quickActions.map(({ id, label, icon: Icon }) => (
        <Button
          key={id}
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onAction(id)}
        >
          <Icon aria-hidden="true" />
          {label}
        </Button>
      ))}
    </div>
  );
}
```
