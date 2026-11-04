"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl, type SegmentedControlOption } from "@/components/ui/segmented-control";

export type ListView = "grid" | "list";

const options: readonly SegmentedControlOption<ListView>[] = [
  { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List view", icon: <List />, iconOnly: true },
];

/** Switches a list between grid and list view, icon only. The parent holds the choice. */
export function ViewSwitcher({ view, onViewChange }: { view: ListView; onViewChange: (view: ListView) => void }) {
  return <SegmentedControl label="View" value={view} onValueChange={onViewChange} options={options} />;
}
