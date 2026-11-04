```tsx
"use client";

import { useState } from "react";
import { Bold, Eye, Italic, Link, Underline } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

// Decision: the toolbar owns the on/off state of Bold, Italic and Underline and shows it; applying the formatting to the text, and binding ⌘B / ⌘I / ⌘U, belongs to the editor, since this component receives only onInsertLink.
// Decision: the group is labelled "Formatting" for screen readers; Preview is a plain link to /preview.

export function EditorToolbar(props: { onInsertLink: () => void }) {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);

  return (
    <div role="group" aria-label="Formatting" className="flex items-center gap-related">
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button
          variant="ghost"
          size="xs"
          icon={<Bold />}
          label="Bold"
          pressed={bold}
          onPressedChange={setBold}
        />
      </Tooltip>

      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button
          variant="ghost"
          size="xs"
          icon={<Italic />}
          label="Italic"
          pressed={italic}
          onPressedChange={setItalic}
        />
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
        <Button
          variant="ghost"
          size="xs"
          icon={<Link />}
          label="Insert link"
          onClick={props.onInsertLink}
        />
      </Tooltip>

      <div className="ml-auto">
        <Button variant="ghost" size="xs" icon={<Eye />} href="/preview">
          Preview
        </Button>
      </div>
    </div>
  );
}
```
