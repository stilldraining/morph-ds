```tsx
"use client";

import { Link as LinkIcon, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

// Client component: it passes handlers to Button, so it runs in the browser.
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    // A labelled group: three plain actions, not a toolbar, so no arrow-key focus is promised.
    <div role="group" aria-label="Share" className="flex items-center gap-related">
      {/* The brief's "outline" button is the system's secondary variant, the default. */}
      <Button icon={<LinkIcon />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon-only, so it needs a label and a Tooltip naming it. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* The page asks for confirmation itself, so this calls onRevoke directly. */}
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
```
