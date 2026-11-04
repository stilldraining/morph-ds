```tsx
"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div role="group" aria-label="Share" className="flex items-center gap-related">
      {/* The system has no outline variant; secondary (the default) is its bordered, outline-style button. */}
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon-only: named with label and a Tooltip; ghost because it's a quiet, secondary action. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* "Destructive" is the danger variant; the page confirms, so it calls onRevoke directly. Pushed to the far end, away from the safe actions. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
