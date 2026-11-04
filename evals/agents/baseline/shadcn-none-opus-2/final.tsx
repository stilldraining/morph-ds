import { Link, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The sharing actions above a shared document. Revoke sits apart at the far end, so it
 * isn't hit on the way to Copy link; the page confirms it before anything is revoked.
 */
export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void }) {
  const { onCopy, onMore, onRevoke } = props;
  return (
    <div className="flex items-center gap-related">
      <Button variant="secondary" icon={<Link />} onClick={onCopy}>
        Copy link
      </Button>
      <Button variant="secondary" icon={<Share2 />} label="More share options" onClick={onMore} />
      <Button variant="danger" className="ms-auto" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
