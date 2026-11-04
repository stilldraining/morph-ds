"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl, type SegmentedControlOption } from "@/components/ui/segmented-control";

export type ViewSwitcherView = "grid" | "list";

const options: readonly SegmentedControlOption<ViewSwitcherView>[] = [
  { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List view", icon: <List />, iconOnly: true },
];

/**
 * Switches a list between a grid view and a list view. Icon only; each option is still
 * named for screen readers. The parent holds the choice: pass it as view and update it from
 * onViewChange.
 */
export function ViewSwitcher(props: { view: "grid" | "list"; onViewChange: (view: "grid" | "list") => void }) {
  const { view, onViewChange } = props;

  return <SegmentedControl label="View" value={view} onValueChange={onViewChange} options={options} />;
}
