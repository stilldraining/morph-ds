"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

type View = "grid" | "list";

export function ViewSwitcher(props: { view: View; onViewChange: (view: View) => void }) {
  return (
    <SegmentedControl<View>
      label="View"
      value={props.view}
      onValueChange={props.onViewChange}
      options={[
        { value: "grid", label: "Grid", icon: <LayoutGrid />, iconOnly: true },
        { value: "list", label: "List", icon: <List />, iconOnly: true },
      ]}
    />
  );
}
