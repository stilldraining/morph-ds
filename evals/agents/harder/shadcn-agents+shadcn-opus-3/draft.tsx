import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar({ onCopy, onMore, onRevoke }: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div role="group" aria-label="Share" className="flex items-center gap-related">
      {/* Secondary is the outlined button. */}
      <Button icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Tooltip content="More share options">
        <Button icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* The page confirms before revoking, so this commits directly. */}
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
