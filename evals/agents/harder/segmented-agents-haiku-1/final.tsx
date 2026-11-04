"use client";

import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

/**
 * Switches a list between a grid view and a list view. Icon only, each option named
 * for screen readers. The parent holds the choice: it passes `view` and updates it
 * from `onViewChange`.
 */
export function ViewSwitcher({
  view,
  onViewChange,
}: {
  view: "grid" | "list";
  onViewChange: (view: "grid" | "list") => void;
}) {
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
