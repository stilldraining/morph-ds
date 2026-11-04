import { LayoutGrid, List } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

export type ListView = "grid" | "list";

/**
 * Switches a list between a grid and a list view. Icon only; each option is named
 * for screen readers. The parent holds the choice: it passes `view` and sets it in
 * `onViewChange`.
 */
export function ViewSwitcher(props: { view: ListView; onViewChange: (view: ListView) => void }) {
  return (
    <SegmentedControl<ListView>
      label="View"
      value={props.view}
      onValueChange={props.onViewChange}
      options={[
        { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
        { value: "list", label: "List view", icon: <List />, iconOnly: true },
      ]}
    />
  );
}
