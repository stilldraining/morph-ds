"use client";

import { Bold, Italic, Link } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function FormatToolbar(props: { onBold: () => void; onItalic: () => void; onLink: () => void }) {
  const { onBold, onItalic, onLink } = props;

  return (
    <div className="flex items-center gap-related">
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="xs" label="Bold" icon={<Bold />} onClick={() => onBold()} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="xs" label="Italic" icon={<Italic />} onClick={() => onItalic()} />
      </Tooltip>
      <Tooltip content="Link" shortcut={["mod", "K"]}>
        <Button variant="ghost" size="xs" label="Link" icon={<Link />} onClick={() => onLink()} />
      </Tooltip>
    </div>
  );
}
