```tsx
// components/share-bar.tsx
"use client";

// The callbacks come from the page, so this is a client component.
import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    // A labelled group, as in the Button guide's toolbar example.
    <div role="group" aria-label="Share" className="flex items-center gap-related">
      {/* There is no outline variant, so "outline" maps to secondary, the default. */}
      <Button variant="secondary" icon={<Link />} onClick={() => onCopy()}>
        Copy link
      </Button>
      {/* A quiet ghost icon action; it keeps the default size so the row shares one height. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={() => onMore()} />
      </Tooltip>
      {/* Pushed to the far end; the page asks for confirmation itself, so onRevoke is called directly. */}
      <Button variant="danger" className="ml-auto" onClick={() => onRevoke()}>
        Revoke access
      </Button>
    </div>
  );
}
```
