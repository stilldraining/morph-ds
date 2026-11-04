```tsx
"use client";

import { Link, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

// Decided: the design system's docs weren't available, so this assumes a shadcn-style Button API (variant "outline" | "destructive", size "icon").
export function ShareBar(props: {
  onCopy: () => void;
  onMore: () => void;
  onRevoke: () => void;
}) {
  const { onCopy, onMore, onRevoke } = props;

  return (
    // Decided: a labelled toolbar row, copy and more grouped on the left, the destructive action pushed to the far end so it is not hit by accident.
    <div role="toolbar" aria-label="Share" className={cn("flex items-center gap-2")}>
      <Button type="button" variant="outline" onClick={onCopy}>
        {/* Decided: the icon is decorative; the button's text names the action. */}
        <Link aria-hidden="true" />
        Copy link
      </Button>

      {/* Decided: an icon-only button needs an accessible name, so it gets aria-label "More share options". */}
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="More share options"
        onClick={onMore}
      >
        <Share2 aria-hidden="true" />
      </Button>

      {/* The page asks for confirmation itself, so onRevoke is called directly. */}
      <Button type="button" variant="destructive" className="ml-auto" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  );
}
```
