"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

/** The sharing actions above a document: copy its link, more options, and revoke access. The page asks for confirmation before onRevoke runs. */
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div role="group" aria-label="Share" className="flex items-center gap-related">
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
