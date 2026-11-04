```tsx
"use client";

import { Link as LinkIcon, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

// The system has no outline variant, so "Copy link" uses the secondary button (the default).
// Revoke is danger and sits at the far end of the row, apart from the sharing actions.
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div className="flex items-center gap-related">
      <Button icon={<LinkIcon />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon-only: label names it for screen readers, and the tooltip names it on hover. Ghost keeps it quiet. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* The page asks for confirmation itself, so this calls onRevoke directly. */}
      <Button variant="danger" className="ml-auto" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
```
