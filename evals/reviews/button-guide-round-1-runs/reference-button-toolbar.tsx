"use client";

import { Bold, Eye, Italic, Link, Underline } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function EditorToolbar(props: { onInsertLink: () => void }) {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  return (
    <div className="flex items-center gap-1">
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="xs" icon={<Bold />} label="Bold" pressed={bold} onPressedChange={setBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="xs" icon={<Italic />} label="Italic" pressed={italic} onPressedChange={setItalic} />
      </Tooltip>
      <Tooltip content="Underline" shortcut={["mod", "U"]}>
        <Button variant="ghost" size="xs" icon={<Underline />} label="Underline" pressed={underline} onPressedChange={setUnderline} />
      </Tooltip>
      <Tooltip content="Insert link">
        <Button variant="ghost" size="xs" icon={<Link />} label="Insert link" onClick={props.onInsertLink} />
      </Tooltip>
      <Button href="/preview" variant="ghost" size="xs" icon={<Eye />} className="ml-auto">
        Preview
      </Button>
    </div>
  );
}
