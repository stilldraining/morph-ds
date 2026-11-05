// Generated from components/ui/tooltip.docs.ts by npm run guides:build: example 1, "A toolbar of icon-only buttons, each with its name and shortcut". Don't edit.
"use client";

import { Redo2, Undo2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function HistoryButtons({ canUndo, canRedo, onUndo, onRedo }: { canUndo: boolean; canRedo: boolean; onUndo: () => void; onRedo: () => void }) {
  return (
    <div className="flex gap-1">
      <Tooltip content="Undo" shortcut={["mod", "Z"]}>
        <Button variant="ghost" size="sm" icon={<Undo2 />} label="Undo" disabled={!canUndo} onClick={onUndo} />
      </Tooltip>
      <Tooltip content="Redo" shortcut={["mod", "shift", "Z"]}>
        <Button variant="ghost" size="sm" icon={<Redo2 />} label="Redo" disabled={!canRedo} onClick={onRedo} />
      </Tooltip>
    </div>
  );
}
