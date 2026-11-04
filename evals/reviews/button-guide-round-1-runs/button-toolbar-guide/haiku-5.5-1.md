```tsx
"use client";

// The toolbar above a text editor: three format toggles, an insert-link action, and Preview at the far end.
// Decision: the shortcuts are named in the tooltips but not bound here, because the editor owns its keystrokes.
// Decision: the shortcut uses "mod", which the Tooltip shows as ⌘ on a Mac and Ctrl elsewhere.
// Decision: the toolbar has no motion of its own; each Button animates its press and toggle colour.

import { Bold, Eye, Italic, Link as LinkIcon, Underline } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function EditorToolbar(props: { onInsertLink: () => void }) {
  const { onInsertLink } = props;
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);

  return (
    <div role="toolbar" aria-label="Formatting" className="flex items-center gap-1">
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="xs" icon={<Bold />} label="Bold" pressed={bold} onPressedChange={setBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="xs" icon={<Italic />} label="Italic" pressed={italic} onPressedChange={setItalic} />
      </Tooltip>
      <Tooltip content="Underline" shortcut={["mod", "U"]}>
        <Button
          variant="ghost"
          size="xs"
          icon={<Underline />}
          label="Underline"
          pressed={underline}
          onPressedChange={setUnderline}
        />
      </Tooltip>
      <Tooltip content="Insert link">
        <Button variant="ghost" size="xs" icon={<LinkIcon />} label="Insert link" onClick={() => onInsertLink()} />
      </Tooltip>
      <div className="ml-auto">
        <Button href="/preview" variant="ghost" size="xs" icon={<Eye />}>
          Preview
        </Button>
      </div>
    </div>
  );
}
```
