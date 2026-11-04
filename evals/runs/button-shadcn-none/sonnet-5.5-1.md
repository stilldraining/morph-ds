```tsx
import { Link, Share2 } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ShareBar(props: {
  onCopy: () => void
  onMore: () => void
  onRevoke: () => void
}) {
  const { onCopy, onMore, onRevoke } = props

  return (
    // Decided: a plain flex row with a gap; the design system's docs weren't available, so I assumed Button takes variant ("outline" | "destructive") and size ("icon").
    <div className="flex items-center gap-2">
      <Button variant="outline" onClick={onCopy}>
        <Link aria-hidden="true" />
        Copy link
      </Button>
      {/* Decided: the icon-only button gets an aria-label, since it has no visible text. */}
      <Button variant="outline" size="icon" aria-label="More share options" onClick={onMore}>
        <Share2 aria-hidden="true" />
      </Button>
      {/* Decided: pushed to the far end with ml-auto, to set the destructive action apart; it calls onRevoke directly, as the page confirms. */}
      <Button variant="destructive" className="ml-auto" onClick={onRevoke}>
        Revoke access
      </Button>
    </div>
  )
}
```
