```tsx
"use client";

import { Link as LinkIcon, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    // Decided: the system has no outline variant, so "Copy link" is secondary (the default, closest to outline); the share-options icon button is ghost and sits at the same default size.
    // Decided: Revoke access calls onRevoke directly (no in-place confirmation), because the page asks for confirmation itself.
    <div role="group" aria-label="Sharing" className="flex items-center gap-related">
      <Button icon={<LinkIcon />} onClick={onCopy}>
        Copy link
      </Button>
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* Decided: Revoke is pushed to the far end with ml-auto so the destructive action is set apart from the safe ones. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
