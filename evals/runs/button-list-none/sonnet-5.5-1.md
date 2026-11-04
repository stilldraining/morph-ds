```tsx
import type { ComponentType } from "react";
import { FilePlus, Upload, Share2, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

type ActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = {
  id: ActionId;
  label: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const ACTIONS: QuickAction[] = [
  { id: "new-file", label: "New file", icon: FilePlus },
  { id: "upload", label: "Upload", icon: Upload },
  { id: "share", label: "Share", icon: Share2 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    // Decided: "quiet" means the design system Button's "ghost" variant (assumed to exist); plain flex row with a small gap.
    <div className="flex flex-wrap items-center gap-1">
      {ACTIONS.map(({ id, label, icon: Icon }) => (
        // Decided: icon is decorative (aria-hidden), placed before the text as a child of the Button.
        <Button
          key={id}
          type="button"
          variant="ghost"
          onClick={() => props.onAction(id)}
        >
          <Icon aria-hidden />
          {label}
        </Button>
      ))}
    </div>
  );
}
```
