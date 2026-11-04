"use client";

import * as React from "react";
import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The sharing actions above a shared document: copy the link, open more share options,
 * or revoke access. Revoke is destructive, so it sits last and is styled as danger. The
 * page asks for confirmation before it calls onRevoke.
 */
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="secondary" size="sm" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Button variant="ghost" size="sm" label="More share options" icon={<Share2 />} onClick={onMore} />
      <Button variant="danger" size="sm" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
