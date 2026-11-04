"use client";

import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

/** The sharing actions above a shared document. Revoke calls straight through: the page confirms it. */
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-related">
      <Button icon={<Link />} onClick={props.onCopy}>
        Copy link
      </Button>
      <Button icon={<Share2 />} label="More share options" onClick={props.onMore} />
      <Button variant="danger" onClick={props.onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
