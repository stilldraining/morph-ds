```tsx
"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div className="flex items-center gap-related">
      {/* Decided: the system has no outline variant, so "outline" maps to secondary, its default. */}
      <Button icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Decided: a ghost button at the default md size, so it matches the height of its neighbours; it is icon-only, so it has a label and a Tooltip. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* Decided: danger is committed directly, with no in-place confirmation, because the page asks for confirmation itself; ml-auto pushes it to the far end, away from the safe actions. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
