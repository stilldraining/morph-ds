"use client";

import * as React from "react";
import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

export type View = "grid" | "list";

export type ViewSwitcherProps = {
  /** The chosen view. The parent holds it. */
  view: View;
  /** Called with the new view when one is chosen. */
  onViewChange: (view: View) => void;
};

/**
 * Switches a list between a grid and a rows view. Icon only: each option is read out by
 * its label ("Grid view", "List view"). The parent keeps the choice; this only reports it.
 */
export function ViewSwitcher({ view, onViewChange }: ViewSwitcherProps) {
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
