"use client";

import { Bold, Italic, Link } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/** Bold, italic and link for a piece of text. "mod" shows as ⌘ on a Mac and Ctrl elsewhere. */
export function FormatToolbar(props: { onBold: () => void; onItalic: () => void; onLink: () => void }) {
  const { onBold, onItalic, onLink } = props;
  return (
    // A labelled group, not role="toolbar": that role promises arrow-key focus, which this row doesn't have.
    <div role="group" aria-label="Format" className="flex items-center gap-related">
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
