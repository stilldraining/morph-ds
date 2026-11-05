"use client";

import * as React from "react";
import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl, type SegmentedControlOption } from "@/components/ui/segmented-control";

type View = "grid" | "list";

/** Both options are icon only, so each is read out by its label: "Grid view", "List view". */
const options: readonly SegmentedControlOption<View>[] = [
  { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List view", icon: <List />, iconOnly: true },
];

/**
 * Switches a list between grid and list layouts. The parent holds the choice: pass the
 * current view, and set it from onViewChange.
 */
export function ViewSwitcher(props: { view: "grid" | "list"; onViewChange: (view: "grid" | "list") => void }) {
  return <SegmentedControl label="View" value={props.view} onValueChange={props.onViewChange} options={options} />;
}
