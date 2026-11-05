// Generated from components/ui/segmented-control.docs.ts by npm run guides:build: example 2, "A toolbar's alignment: plain, icon-only, beside its buttons". Don't edit.
"use client";

import { useState } from "react";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

type Align = "left" | "center" | "right";

export function AlignTool() {
  const [align, setAlign] = useState<Align>("left");
  return (
    <SegmentedControl
      plain
      label="Text alignment"
      value={align}
      onValueChange={setAlign}
      options={[
        { value: "left", label: "Align left", icon: <AlignLeft />, iconOnly: true },
        { value: "center", label: "Align centre", icon: <AlignCenter />, iconOnly: true },
        { value: "right", label: "Align right", icon: <AlignRight />, iconOnly: true },
      ]}
    />
  );
}
