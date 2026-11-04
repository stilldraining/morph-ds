"use client";

import * as React from "react";
import { FilePlus, Settings, Share2, Upload, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type QuickAction = {
  id: "new-file" | "upload" | "share" | "settings";
  label: string;
  icon: LucideIcon;
};

/** Quiet ghost buttons: each shows its icon before its text. */
const quickActions: readonly QuickAction[] = [
  { id: "new-file", label: "New file", icon: FilePlus },
  { id: "upload", label: "Upload", icon: Upload },
  { id: "share", label: "Share", icon: Share2 },
  { id: "settings", label: "Settings", icon: Settings },
];

/** A row of quiet actions. Each calls onAction with its id. */
export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {quickActions.map((action) => (
        <Button key={action.id} variant="ghost" size="sm" icon={<action.icon />} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
