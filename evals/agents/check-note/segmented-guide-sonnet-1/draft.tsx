"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

type View = "grid" | "list";

export function ViewSwitcher({ view, onViewChange }: { view: View; onViewChange: (view: View) => void }) {
  return (
    <SegmentedControl<View>
      label="View"
      value={view}
      onValueChange={onViewChange}
      options={[
        { value: "grid", label: "Grid", icon: <LayoutGrid />, iconOnly: true },
        { value: "list", label: "List", icon: <List />, iconOnly: true },
      ]}
    />
  );
}
