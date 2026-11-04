```tsx
"use client";

import { useState } from "react";
import { Bold, Eye, Italic, Link, Underline } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/cn";

type Format = "bold" | "italic" | "underline";

const formats = [
  { id: "bold", label: "Bold", icon: <Bold />, key: "B" },
  { id: "italic", label: "Italic", icon: <Italic />, key: "I" },
  { id: "underline", label: "Underline", icon: <Underline />, key: "U" },
] as const;

export function EditorToolbar(props: { onInsertLink: () => void }) {
  const [active, setActive] = useState<Record<Format, boolean>>({
    bold: false,
    italic: false,
    underline: false,
  });

  return (
    // Decision: a plain labelled row rather than role="toolbar", which would promise arrow-key roving focus this toolbar doesn't build.
    <div
      aria-label="Formatting"
      role="group"
      className={cn("flex items-center gap-related")}
    >
      {formats.map((format) => (
        // Decision: the tooltips only show the shortcuts; the editor binds the keys, since a global Mod+B here would clash with the sidebar's Mod+B.
        <Tooltip key={format.id} content={format.label} shortcut={["mod", format.key]}>
          <Button
            variant="ghost"
            size="xs"
            icon={format.icon}
            label={format.label}
            pressed={active[format.id]}
            onPressedChange={(on) => setActive((prev) => ({ ...prev, [format.id]: on }))}
          />
        </Tooltip>
      ))}

      <Tooltip content="Insert link">
        <Button
          variant="ghost"
          size="xs"
          icon={<Link />}
          label="Insert link"
          onClick={props.onInsertLink}
        />
      </Tooltip>

      {/* Decision: Preview is a quiet ghost link pushed to the far end with ml-auto; Button's href renders a real <a>. */}
      <Button variant="ghost" size="xs" icon={<Eye />} href="/preview" className="ml-auto">
        Preview
      </Button>
    </div>
  );
}
```
