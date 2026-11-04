import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ShareBar({ onCopy, onMore, onRevoke }: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  return (
    <div className="flex items-center gap-related">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Button variant="secondary" icon={<Share2 />} label="More share options" onClick={onMore} />
      {/* The page asks for confirmation itself, so this commits directly. */}
      <Button variant="danger" onClick={onRevoke} className="ml-auto">
        Revoke access
      </Button>
    </div>
  );
}
