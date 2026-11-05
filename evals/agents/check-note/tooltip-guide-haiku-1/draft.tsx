"use client";

import * as React from "react";
import { Bold, Italic, Link } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/**
 * Bold, italic and link as icon-only buttons, each with its name and shortcut on hover or focus.
 * "mod" shows ⌘ on a Mac and Ctrl elsewhere, so the shortcuts need no platform check here.
 */
export function FormatToolbar(props: { onBold: () => void; onItalic: () => void; onLink: () => void }) {
  return (
    <div className="flex gap-1">
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="xs" icon={<Bold />} label="Bold" onClick={props.onBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="xs" icon={<Italic />} label="Italic" onClick={props.onItalic} />
      </Tooltip>
      <Tooltip content="Link" shortcut={["mod", "K"]}>
        <Button variant="ghost" size="xs" icon={<Link />} label="Link" onClick={props.onLink} />
      </Tooltip>
    </div>
  );
}
