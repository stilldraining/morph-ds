```tsx
"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    // A labelled group (role="toolbar" would promise arrow-key focus, which this row doesn't have); it wraps on narrow screens.
    <div role="group" aria-label="Sharing" className="flex flex-wrap items-center gap-related">
      {/* "Outline" maps to secondary, the system's default variant, so no variant is set. */}
      <Button icon={<Link />} onClick={props.onCopy}>
        Copy link
      </Button>
      {/* No icon size: an icon with a label is the icon-only button, and its Tooltip names it. Secondary, like Copy link. */}
      <Tooltip content="More share options">
        <Button icon={<Share2 />} label="More share options" onClick={props.onMore} />
      </Tooltip>
      {/* "Destructive" maps to danger. The page confirms, so it calls onRevoke directly; ml-auto keeps it apart from the others. */}
      <Button variant="danger" onClick={props.onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
