"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl, type SegmentedControlOption } from "@/components/ui/segmented-control";

type View = "grid" | "list";

const options: readonly SegmentedControlOption<View>[] = [
  { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List view", icon: <List />, iconOnly: true },
];

/** Switches a list between grid and list layouts. The parent holds the choice. */
export function ViewSwitcher({ view, onViewChange }: { view: View; onViewChange: (view: View) => void }) {
  return <SegmentedControl label="View" value={view} onValueChange={onViewChange} options={options} />;
}
