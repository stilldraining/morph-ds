```tsx
// No "use client": this takes functions as props, so its parent is already a client component, and Button and Tooltip mark themselves.
import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    // A labelled group, not role="toolbar", since the row has no arrow-key focus.
    <div role="group" aria-label="Share" className="flex items-center gap-related">
      {/* "Outline" maps to secondary, the system's bordered default; there's no outline variant. */}
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon-only, so it takes label and a Tooltip that names it; there's no icon size. */}
      <Tooltip content="More share options">
        <Button variant="secondary" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* "Destructive" maps to danger; called directly because the page asks for confirmation itself. Pushed to the end, away from the safe actions. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
```
