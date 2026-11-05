"use client";

import { Bold, Italic, Link as LinkIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/** Bold, italic and link, as icon-only buttons. Each names itself and its shortcut: "mod" is ⌘ on a Mac and Ctrl elsewhere. */
export function FormatToolbar(props: { onBold: () => void; onItalic: () => void; onLink: () => void }) {
  const { onBold, onItalic, onLink } = props;
  return (
    <div role="group" aria-label="Format" className="flex gap-related">
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="xs" icon={<Bold />} label="Bold" onClick={onBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="xs" icon={<Italic />} label="Italic" onClick={onItalic} />
      </Tooltip>
      <Tooltip content="Link" shortcut={["mod", "K"]}>
        <Button variant="ghost" size="xs" icon={<LinkIcon />} label="Link" onClick={onLink} />
      </Tooltip>
    </div>
  );
}
