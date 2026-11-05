"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl, type SegmentedControlOption } from "@/components/ui/segmented-control";

const options: readonly SegmentedControlOption<"grid" | "list">[] = [
  { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List view", icon: <List />, iconOnly: true },
];

/**
 * Switches a list between grid and list view. Icon only; the labels are read out.
 * The parent holds the choice: it passes view and sets it from onViewChange.
 */
export function ViewSwitcher(props: { view: "grid" | "list"; onViewChange: (view: "grid" | "list") => void }) {
  const { view, onViewChange } = props;

  return <SegmentedControl label="View" value={view} onValueChange={onViewChange} options={options} />;
}
