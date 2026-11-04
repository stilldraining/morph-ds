"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div role="group" aria-label="Share" className="flex items-center gap-related">
      <Button icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Tooltip content="More share options">
        <Button icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* The page asks for confirmation before revoking, so this calls straight through. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
