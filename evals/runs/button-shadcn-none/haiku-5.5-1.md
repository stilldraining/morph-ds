```tsx
"use client";
// Decision: marked as a client component because the parent passes event handlers in.
import { Link as LinkIcon, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// Decision: the Button variant and size names ("outline", "ghost", "destructive", size "icon")
// are assumed, because the design system's docs were not available to check.
// Decision: no motion here, since the task asks for none.
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" onClick={onCopy}>
        <LinkIcon />
        Copy link
      </Button>
      {/* Decision: icon-only, so it gets an accessible name and a quiet ghost style. */}
      <Button variant="ghost" size="icon" aria-label="More share options" onClick={onMore}>
        <Share2 />
      </Button>
      {/* Decision: no confirm step here, because the page asks for confirmation itself. */}
      <Button variant="destructive" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
```
