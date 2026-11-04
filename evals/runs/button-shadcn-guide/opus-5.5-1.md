```tsx
"use client";

import { Link as LinkIcon, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    // A labelled group, not role="toolbar", which would promise arrow-key focus this row doesn't have.
    <div role="group" aria-label="Sharing" className="flex flex-wrap items-center gap-related">
      {/* "Outline" is the system's secondary, the default variant, so no variant is set. */}
      <Button icon={<LinkIcon />} onClick={props.onCopy}>
        Copy link
      </Button>
      {/* There's no icon size: icon-only is the icon plus a label, named again by a Tooltip; left secondary to pair with Copy link. */}
      <Tooltip content="More share options">
        <Button icon={<Share2 />} label="More share options" onClick={props.onMore} />
      </Tooltip>
      {/* "Destructive" is the system's danger. No question in place: the page asks first, so it calls onRevoke directly. Set apart at the far end. */}
      <Button variant="danger" onClick={props.onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
