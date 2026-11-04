```tsx
"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    // A labelled group, not role="toolbar": that would promise arrow-key focus this row doesn't have.
    <div role="group" aria-label="Sharing" className="flex items-center gap-related">
      {/* Outline is secondary here: the system has no outline variant, and secondary is its default. */}
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon-only: icon plus label (the system has no icon size), named by a Tooltip. Secondary, to pair with Copy link. */}
      <Tooltip content="More share options">
        <Button variant="secondary" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* Danger is the system's destructive. The page confirms itself, so onRevoke is called directly. ml-auto sets it apart. */}
      <Button variant="danger" className="ml-auto" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
```
