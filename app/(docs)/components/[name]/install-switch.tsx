"use client";

import * as React from "react";

import { SegmentedControl } from "@/components/ui/segmented-control";

/** Step 1 of Installation: the system's own command, or the same thing done by hand. */
export function InstallSwitch({ command, manual }: { command: React.ReactNode; manual: React.ReactNode }) {
  const [how, setHow] = React.useState<"command" | "manual">("command");
  return (
    <div className="flex flex-col gap-related">
      <SegmentedControl
        label="How to install"
        value={how}
        onValueChange={setHow}
        options={[
          { value: "command", label: "Command" },
          { value: "manual", label: "Manual" },
        ]}
        className="self-start"
      />
      {how === "command" ? command : manual}
    </div>
  );
}
