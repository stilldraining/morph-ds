"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

/** Switches a list between a grid and a list. The parent holds the choice. */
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
