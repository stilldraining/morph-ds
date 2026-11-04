```tsx
"use client";

import { useState } from "react";
import { Bold, Eye, Italic, Link, Underline } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/cn";

type Format = "bold" | "italic" | "underline";

// Decided: the toggles' on/off state lives here, off to start, as asked.
// Decided: the shortcuts are only shown in the tooltips ("mod" is ⌘ on a Mac, Ctrl elsewhere);
// the editor beneath is expected to handle the keys themselves.
const formats: { id: Format; label: string; icon: React.ReactElement; key: string }[] = [
  { id: "bold", label: "Bold", icon: <Bold />, key: "B" },
  { id: "italic", label: "Italic", icon: <Italic />, key: "I" },
  { id: "underline", label: "Underline", icon: <Underline />, key: "U" },
];

export function EditorToolbar(props: { onInsertLink: () => void }) {
  const [on, setOn] = useState<Record<Format, boolean>>({
    bold: false,
    italic: false,
    underline: false,
  });

  return (
    // Decided: ghost buttons at size xs, as the design system recommends for toolbar tools.
    <div
      role="toolbar"
      aria-label="Text formatting"
      className={cn("flex items-center gap-related border-b border-line-subtle p-2")}
    >
      {formats.map((f) => (
        <Tooltip key={f.id} content={f.label} shortcut={["mod", f.key]}>
          <Button
            variant="ghost"
            size="xs"
            icon={f.icon}
            label={f.label}
            pressed={on[f.id]}
            onPressedChange={(next) => setOn((prev) => ({ ...prev, [f.id]: next }))}
          />
        </Tooltip>
      ))}

      {/* Decided: Insert link has no shortcut, since none was specified. */}
      <Tooltip content="Insert link">
        <Button
          variant="ghost"
          size="xs"
          icon={<Link />}
          label="Insert link"
          onClick={props.onInsertLink}
        />
      </Tooltip>

      {/* Decided: Preview is a Button with href, which renders a real link to /preview, pushed to the far end. */}
      <Button
        className="ml-auto"
        variant="ghost"
        size="xs"
        icon={<Eye />}
        href="/preview"
      >
        Preview
      </Button>
    </div>
  );
}
```
