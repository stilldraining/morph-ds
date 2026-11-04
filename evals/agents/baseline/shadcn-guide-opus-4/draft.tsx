"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div role="group" aria-label="Sharing" className="flex items-center gap-related">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Button variant="secondary" icon={<Share2 />} label="More share options" onClick={onMore} />
      {/* The page asks for confirmation before revoking, so this calls straight through. */}
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
