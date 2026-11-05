// Generated from components/ui/segmented-control.docs.ts by npm run guides:build: example 1, "A chart's period, with the parent holding the choice". Don't edit.
"use client";

import { SegmentedControl } from "@/components/ui/segmented-control";

export type Range = "7d" | "30d" | "90d";

export function RangePicker({ range, onRangeChange }: { range: Range; onRangeChange: (range: Range) => void }) {
  return (
    <SegmentedControl
      label="Range"
      value={range}
      onValueChange={onRangeChange}
      options={[
        { value: "7d", label: "7 days" },
        { value: "30d", label: "30 days" },
        { value: "90d", label: "90 days" },
      ]}
    />
  );
}
