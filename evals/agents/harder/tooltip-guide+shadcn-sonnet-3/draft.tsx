"use client";

import { Bold, Italic, Link } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function FormatToolbar({ onBold, onItalic, onLink }: { onBold: () => void; onItalic: () => void; onLink: () => void }) {
  return (
    <div role="toolbar" aria-label="Formatting" className="flex items-center gap-related">
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" icon={<Bold />} label="Bold" onClick={onBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" icon={<Italic />} label="Italic" onClick={onItalic} />
      </Tooltip>
      <Tooltip content="Link" shortcut={["mod", "K"]}>
        <Button variant="ghost" icon={<Link />} label="Link" onClick={onLink} />
      </Tooltip>
    </div>
  );
}
