"use client";

import { Bold, Italic, Link as LinkIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/** Bold, italic and link for a piece of text. Each shows its name and shortcut on hover or focus. */
export function FormatToolbar(props: { onBold: () => void; onItalic: () => void; onLink: () => void }) {
  const { onBold, onItalic, onLink } = props;
  return (
    // A labelled group: role="toolbar" would promise arrow-key focus, which this row doesn't have.
    <div role="group" aria-label="Format" className="flex gap-related">
      {/* "mod" shows as ⌘ on a Mac and Ctrl elsewhere. */}
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="sm" icon={<Bold />} label="Bold" onClick={onBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="sm" icon={<Italic />} label="Italic" onClick={onItalic} />
      </Tooltip>
      <Tooltip content="Link" shortcut={["mod", "K"]}>
        <Button variant="ghost" size="sm" icon={<LinkIcon />} label="Link" onClick={onLink} />
      </Tooltip>
    </div>
  );
}
