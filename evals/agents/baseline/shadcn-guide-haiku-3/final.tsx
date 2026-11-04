"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

/** The sharing actions above a document: copy its link, more options, or revoke access. The page confirms a revoke itself. */
export function ShareBar({ onCopy, onMore, onRevoke }: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div className="flex items-center gap-related">
      <Button variant="secondary" icon={<Link />} onClick={() => onCopy()}>
        Copy link
      </Button>
      <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={() => onMore()} />
      <Button variant="danger" onClick={() => onRevoke()}>
        Revoke access
      </Button>
    </div>
  );
}
