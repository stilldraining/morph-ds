"use client";

import * as React from "react";
import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl, type SegmentedControlOption } from "@/components/ui/segmented-control";

type View = "grid" | "list";

const options: readonly SegmentedControlOption<View>[] = [
  { value: "grid", label: "Grid", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List", icon: <List />, iconOnly: true },
];

/**
 * Switches a list between grid and list views. Icon only; the parent holds the choice.
 */
export function ViewSwitcher({
  view,
  onViewChange,
}: {
  view: View;
  onViewChange: (view: View) => void;
}) {
  return <SegmentedControl label="View" value={view} onValueChange={onViewChange} options={options} />;
}
