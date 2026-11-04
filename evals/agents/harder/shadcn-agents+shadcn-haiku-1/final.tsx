"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/** The sharing actions above a document. Revoke runs at once: the page asks for confirmation itself. */
export function ShareBar({ onCopy, onMore, onRevoke }: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div className="flex items-center gap-related">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      {/* Icon only, so it needs a label for screen readers and a Tooltip that names it. */}
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
