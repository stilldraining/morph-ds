"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

/** The sharing actions above a document: copy the link, more options, or revoke access. */
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Button variant="ghost" icon={<Share2 />} label="More share options" onClick={onMore} />
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
