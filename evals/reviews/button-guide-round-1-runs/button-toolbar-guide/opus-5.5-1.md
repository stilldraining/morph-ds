```tsx
"use client";

import { Bold, Eye, Italic, Link, Underline } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function EditorToolbar(props: { onInsertLink: () => void }) {
  const { onInsertLink } = props;
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);

  return (
    // Decided: role="toolbar" with a name, so the row reads as one group of controls.
    <div role="toolbar" aria-label="Formatting" className="flex items-center gap-1">
      {/* Decided: "mod" lets the Tooltip show ⌘ on a Mac and Ctrl elsewhere; the editor itself owns the key bindings. */}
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
      {/* Decided: Insert link has no shortcut, so its tooltip only names it. */}
      <Tooltip content="Insert link">
        <Button variant="ghost" size="xs" icon={<Link />} label="Insert link" onClick={onInsertLink} />
      </Tooltip>
      {/* Decided: ghost at xs to match the toolbar; ms-auto pushes it to the far end, and flips in right-to-left. */}
      <Button href="/preview" variant="ghost" size="xs" icon={<Eye />} className="ms-auto">
        Preview
      </Button>
    </div>
  );
}
```
