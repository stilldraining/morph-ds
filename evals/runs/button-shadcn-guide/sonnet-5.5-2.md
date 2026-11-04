```tsx
"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar({ onCopy, onMore, onRevoke }: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div role="group" aria-label="Sharing" className="flex flex-wrap items-center gap-related">
      {/* "Outline" is the secondary variant here: the system has no outline variant. */}
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon-only, so a quiet ghost named by its label and a tooltip, at the same size as the buttons beside it. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* Danger, set apart at the far end; the page confirms, so this calls onRevoke directly. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
