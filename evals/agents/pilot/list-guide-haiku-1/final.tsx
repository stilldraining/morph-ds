"use client";

import { FilePlus, Settings, Share2, Upload, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

const actions: { id: QuickActionId; label: string; icon: LucideIcon }[] = [
  { id: "new-file", label: "New file", icon: FilePlus },
  { id: "upload", label: "Upload", icon: Upload },
  { id: "share", label: "Share", icon: Share2 },
  { id: "settings", label: "Settings", icon: Settings },
];

/** A quiet row of actions: each button calls onAction with its id. */
export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {actions.map((action) => (
        <Button key={action.id} variant="ghost" size="sm" icon={<action.icon />} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
