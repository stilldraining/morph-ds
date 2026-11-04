"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/** The sharing actions above a document: copy the link, more share options, and revoke access. */
export function ShareBar({ onCopy, onMore, onRevoke }: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div className="flex items-center gap-related">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Tooltip content="More share options">
        <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* Revoking asks for confirmation on the page itself, so this calls onRevoke directly. */}
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
