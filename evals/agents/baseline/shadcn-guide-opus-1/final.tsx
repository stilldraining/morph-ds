"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div role="group" aria-label="Sharing" className="flex items-center gap-related">
      <Button icon={<Link />} onClick={props.onCopy}>
        Copy link
      </Button>
      <Tooltip content="More share options">
        <Button icon={<Share2 />} label="More share options" onClick={props.onMore} />
      </Tooltip>
      {/* The page confirms before revoking, so this calls straight through. */}
      <Button variant="danger" onClick={props.onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
