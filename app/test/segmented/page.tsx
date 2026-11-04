"use client";

import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";

const sizes = [
  { value: "s", label: "S", spokenLabel: "Small" },
  { value: "m", label: "M", spokenLabel: "Medium" },
  { value: "l", label: "L", spokenLabel: "Large" },
];

/** Every size, an option turned off, the whole control turned off, icons, full width and plain. */
export default function SegmentedBench() {
  const [size, setSize] = React.useState("m");
  const [pm, setPm] = React.useState("npm");
  const [align, setAlign] = React.useState("left");
  return (
    <>
      <Button id="before">Before</Button>
      <SegmentedControl label="Size" value={size} onValueChange={setSize} options={sizes} />
      <output id="size">{size}</output>
      <SegmentedControl
        label="Package manager"
        value={pm}
        onValueChange={setPm}
        size="md"
        options={[
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
          { value: "yarn", label: "yarn", disabled: true },
          { value: "bun", label: "bun" },
        ]}
      />
      <output id="pm">{pm}</output>
      <SegmentedControl
        label="Align"
        value={align}
        onValueChange={setAlign}
        size="lg"
        options={[
          { value: "left", label: "Left", icon: <AlignLeft />, iconOnly: true },
          { value: "center", label: "Centre", icon: <AlignCenter />, iconOnly: true },
          { value: "right", label: "Right", icon: <AlignRight />, iconOnly: true },
        ]}
      />
      <SegmentedControl label="Off" value="m" onValueChange={() => {}} options={sizes} disabled />
      <div className="w-80">
        <SegmentedControl label="Wide" value={size} onValueChange={setSize} options={sizes} fullWidth />
      </div>
      <SegmentedControl label="Plain" value={size} onValueChange={setSize} options={sizes} plain />
      <Button id="after">After</Button>
    </>
  );
}
