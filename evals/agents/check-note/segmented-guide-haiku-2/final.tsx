"use client";

import * as React from "react";
import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

/** Grid or list, icon only. The parent holds the choice and passes it in as view. */
export function ViewSwitcher(props: { view: "grid" | "list"; onViewChange: (view: "grid" | "list") => void }) {
  return (
    <SegmentedControl
      label="View"
      value={props.view}
      onValueChange={props.onViewChange}
      options={[
        { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
        { value: "list", label: "List view", icon: <List />, iconOnly: true },
      ]}
    />
  );
}
