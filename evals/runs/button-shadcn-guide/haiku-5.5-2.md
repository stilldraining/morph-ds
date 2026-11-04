```tsx
"use client";

// Client component: it passes the page's handlers to Buttons.
import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

// No motion of its own: each Button animates itself.
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    // A labelled group, not a toolbar: a toolbar would promise arrow-key focus, which this row doesn't have.
    <div role="group" aria-label="Sharing" className="flex flex-wrap items-center gap-related">
      {/* All three are xs, the toolbar height, so the row shares one height. */}
      {/* No outline variant exists, so Copy link takes secondary, the nearest one. */}
      <Button variant="secondary" size="xs" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon-only: a quiet ghost with a label, and a Tooltip that names it. */}
      <Tooltip content="More share options">
        <Button variant="ghost" size="xs" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* Pushed to the far end, away from the sharing actions. The page confirms first, so onRevoke is called directly. */}
      <Button variant="danger" size="xs" className="ml-auto" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
```
