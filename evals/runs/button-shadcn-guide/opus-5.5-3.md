```tsx
"use client";

import { Link as LinkIcon, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  // Callbacks are called with no arguments, as typed, so a click event never reaches them.
  return (
    <div role="group" aria-label="Sharing" className="flex flex-wrap items-center gap-related">
      {/* Outline isn't a variant in this system: secondary, the default, is the nearest. */}
      <Button icon={<LinkIcon />} onClick={() => props.onCopy()}>
        Copy link
      </Button>
      {/* Secondary, to pair with Copy link; with no icon size, it's icon plus label, named again by its Tooltip. */}
      <Tooltip content="More share options">
        <Button icon={<Share2 />} label="More share options" onClick={() => props.onMore()} />
      </Tooltip>
      {/* Destructive is danger here, and it calls onRevoke directly as the page confirms; ms-auto sets it apart at the row's end. */}
      <Button variant="danger" onClick={() => props.onRevoke()} className="ms-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
