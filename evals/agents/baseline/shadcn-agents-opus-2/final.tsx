"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div role="group" aria-label="Sharing" className="flex items-center gap-related">
      <Button icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Tooltip content="More share options">
        <Button icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* The page asks for confirmation itself, so this calls onRevoke directly. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
