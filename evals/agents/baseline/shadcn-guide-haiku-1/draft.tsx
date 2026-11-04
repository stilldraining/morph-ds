"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div className="flex items-center gap-related">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Button variant="ghost" size="md" icon={<Share2 />} label="More share options" onClick={onMore} />
      <Button variant="danger" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
