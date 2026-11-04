"use client";

import { Bold, Italic, Link as LinkIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/** Bold, italic and link actions in a row. Each is icon-only, so each has a tooltip that names it and its shortcut. */
export function FormatToolbar(props: { onBold: () => void; onItalic: () => void; onLink: () => void }) {
  return (
    // A labelled group: role="toolbar" would promise arrow-key focus, which this row doesn't have.
    <div role="group" aria-label="Format" className="flex gap-related">
      {/* "mod" shows as ⌘ on a Mac and Ctrl elsewhere. */}
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="xs" icon={<Bold />} label="Bold" onClick={props.onBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="xs" icon={<Italic />} label="Italic" onClick={props.onItalic} />
      </Tooltip>
      <Tooltip content="Link" shortcut={["mod", "K"]}>
        <Button variant="ghost" size="xs" icon={<LinkIcon />} label="Link" onClick={props.onLink} />
      </Tooltip>
    </div>
  );
}
