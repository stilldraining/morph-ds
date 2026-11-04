```tsx
"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

// Client component: it hands click handlers to Button.
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    // A labelled group. Revoke sits at the far end, apart from the sharing actions, since it destroys.
    <div role="group" aria-label="Sharing" className="flex items-center gap-related">
      {/* No outline variant in the system: secondary, the default for most actions. */}
      <Button variant="secondary" icon={<Link />} onClick={() => onCopy()}>
        Copy link
      </Button>
      {/* Icon-only, so it takes a label and a Tooltip naming it. Ghost, as a quiet action. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={() => onMore()} />
      </Tooltip>
      {/* No destructive variant in the system: danger. The page confirms first, so this calls onRevoke directly. */}
      <Button variant="danger" className="ml-auto" onClick={() => onRevoke()}>
        Revoke access
      </Button>
    </div>
  );
}
```
