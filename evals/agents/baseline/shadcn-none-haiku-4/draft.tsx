"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The sharing actions above a document: copy the link, open more share options, or
 * revoke access. The page confirms a revoke itself, so onRevoke runs straight away.
 */
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;

  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" size="sm" icon={<Link />} onClick={() => onCopy()}>
        Copy link
      </Button>
      <Button variant="ghost" size="sm" icon={<Share2 />} label="More share options" onClick={() => onMore()} />
      <Button variant="danger" size="sm" onClick={() => onRevoke()}>
        Revoke access
      </Button>
    </div>
  );
}
