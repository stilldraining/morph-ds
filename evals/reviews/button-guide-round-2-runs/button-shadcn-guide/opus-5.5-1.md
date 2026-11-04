```tsx
import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

// No "use client" here: it holds no state, and the page that passes these handlers is already a client component.
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div role="group" aria-label="Share" className="flex items-center gap-related">
      {/* "Outline" is the system's secondary variant, the default. */}
      <Button icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon-only: named by label and by a Tooltip; secondary to match Copy link beside it. */}
      <Tooltip content="More share options">
        <Button icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* "Destructive" is the danger variant; the page asks for confirmation, so no in-place question here. Set apart at the end with ml-auto. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
