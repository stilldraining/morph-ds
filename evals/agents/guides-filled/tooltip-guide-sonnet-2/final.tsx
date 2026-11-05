"use client";

import { Bold, Italic, Link } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/** Bold, italic and link, as icon-only buttons with their shortcuts in the tooltips. */
export function FormatToolbar({ onBold, onItalic, onLink }: { onBold: () => void; onItalic: () => void; onLink: () => void }) {
  return (
    <div role="toolbar" aria-label="Formatting" className="inline-flex items-center gap-1">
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
