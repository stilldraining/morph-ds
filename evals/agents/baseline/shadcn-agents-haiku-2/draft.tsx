"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar({ onCopy, onMore, onRevoke }: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div className="flex items-center gap-related">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Tooltip content="More share options">
        <Button variant="secondary" icon={<Share2 />} label="More share options" onClick={onMore} />
      </Tooltip>
      {/* The page asks for confirmation itself, so this calls onRevoke straight away. */}
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
