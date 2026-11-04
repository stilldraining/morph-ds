"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

const options = [
  { value: "grid", label: "Grid", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List", icon: <List />, iconOnly: true },
] as const;

/**
 * Switches a list between grid and list views, icon only. The parent holds the choice:
 * it passes view and gets each new choice in onViewChange.
 */
export function ViewSwitcher(props: { view: "grid" | "list"; onViewChange: (view: "grid" | "list") => void }) {
  const { view, onViewChange } = props;

  return <SegmentedControl label="View" value={view} onValueChange={onViewChange} options={options} />;
}
