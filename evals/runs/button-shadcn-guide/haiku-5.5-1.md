```tsx
"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

// Sharing actions above a shared document. The row wraps on narrow screens.
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div role="group" aria-label="Sharing" className="flex flex-wrap items-center gap-related">
      {/* No outline variant in the system, so the secondary (default) button stands in for outline. */}
      <Button variant="secondary" size="sm" icon={<Link />} onClick={props.onCopy}>
        Copy link
      </Button>
      {/* Icon-only, so it is named by a label and a Tooltip; quiet ghost at xs, as the system's small icon actions are. */}
      <Tooltip content="More share options">
        <Button variant="ghost" size="xs" icon={<Share2 />} label="More share options" onClick={props.onMore} />
      </Tooltip>
      {/* The page asks for confirmation itself, so this calls onRevoke straight away; ml-auto sets it apart from the share actions. */}
      <Button variant="danger" size="sm" className="ml-auto" onClick={props.onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
```
