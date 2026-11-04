```tsx
"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div className="flex items-center gap-related">
      {/* This system has no "outline" variant; secondary (the default) is its bordered button, so I used that. */}
      <Button icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon-only: no icon size exists, so it takes label plus a Tooltip naming it; I chose ghost and size md to sit level with its neighbours. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* The page confirms before revoking, as the task says, so this calls onRevoke directly; ml-auto pushes it to the far end, apart from the safe actions. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
