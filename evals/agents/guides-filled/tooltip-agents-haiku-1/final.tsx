"use client";

import { Bold, Italic, Link } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/** Bold, italic and link buttons for formatting text. Each is named, with its shortcut, by a tooltip. */
export function FormatToolbar({ onBold, onItalic, onLink }: { onBold: () => void; onItalic: () => void; onLink: () => void }) {
  return (
    // A labelled group: role="toolbar" would promise arrow-key focus, which this row doesn't have.
    <div role="group" aria-label="Format" className="flex gap-related">
      {/* "mod" shows as ⌘ on a Mac and Ctrl elsewhere. */}
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="xs" icon={<Bold />} label="Bold" onClick={onBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="xs" icon={<Italic />} label="Italic" onClick={onItalic} />
      </Tooltip>
      <Tooltip content="Link" shortcut={["mod", "K"]}>
        <Button variant="ghost" size="xs" icon={<Link />} label="Link" onClick={onLink} />
      </Tooltip>
    </div>
  );
}
