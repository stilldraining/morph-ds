import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

/**
 * Switches a list between a grid view and a list view. Icon only, each option named
 * "Grid" or "List". The parent holds the choice: pass it in as `view` and update it in
 * `onViewChange`.
 */
export function ViewSwitcher(props: { view: "grid" | "list"; onViewChange: (view: "grid" | "list") => void }) {
  return (
    <SegmentedControl
      label="View"
      value={props.view}
      onValueChange={props.onViewChange}
      options={[
        { value: "grid", label: "Grid", icon: <LayoutGrid />, iconOnly: true },
        { value: "list", label: "List", icon: <List />, iconOnly: true },
      ]}
    />
  );
}
