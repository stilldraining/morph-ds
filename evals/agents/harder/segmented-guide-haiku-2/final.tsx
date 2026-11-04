"use client";

import * as React from "react";
import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl, type SegmentedControlOption } from "@/components/ui/segmented-control";

/** Grid and list, icon only. The label names each icon for screen readers. */
const options: readonly SegmentedControlOption<"grid" | "list">[] = [
  { value: "grid", label: "Grid", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List", icon: <List />, iconOnly: true },
];

/**
 * Switches a list between grid and list view. The parent holds the choice: view is what
 * is shown, and onViewChange is called when the user picks the other one.
 */
export function ViewSwitcher(props: { view: "grid" | "list"; onViewChange: (view: "grid" | "list") => void }) {
  return <SegmentedControl label="View" value={props.view} onValueChange={props.onViewChange} options={options} />;
}
