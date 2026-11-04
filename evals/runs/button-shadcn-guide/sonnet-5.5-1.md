```tsx
"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div role="group" aria-label="Sharing actions" className="flex flex-wrap items-center gap-related">
      {/* Decided: this system has no outline variant, so secondary (its default) stands in for it. */}
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Decided: ghost at the default size, so the row lines up; icon-only, so it has a label and a Tooltip naming it. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* Decided: danger (this system's "destructive"), set apart at the far end; no in-place ask, as the page confirms first. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
