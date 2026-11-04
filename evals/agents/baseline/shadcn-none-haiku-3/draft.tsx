"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The sharing actions above a document. Revoke is called directly: the page asks
 * for confirmation itself.
 */
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;

  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Button variant="ghost" label="More share options" icon={<Share2 />} onClick={onMore} />
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
