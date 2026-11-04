"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

/** The sharing actions above a document: copy the link, see more options, or revoke access. */
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;

  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Button variant="ghost" label="More share options" icon={<Share2 />} onClick={onMore} />
      {/* The page confirms before this runs, so it is called directly. */}
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
