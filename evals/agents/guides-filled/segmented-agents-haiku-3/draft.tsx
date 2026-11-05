"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

export type View = "grid" | "list";

/** Switches a list between a grid view and a list view. The parent holds the choice. */
export function ViewSwitcher({ view, onViewChange }: { view: View; onViewChange: (view: View) => void }) {
  return (
    <SegmentedControl
      label="View"
      value={view}
      onValueChange={onViewChange}
      options={[
        { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
        { value: "list", label: "List view", icon: <List />, iconOnly: true },
      ]}
    />
  );
}
