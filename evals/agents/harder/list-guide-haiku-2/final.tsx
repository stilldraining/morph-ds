"use client";

import { FilePlus, Settings, Share2, Upload, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickActionItem = {
  id: QuickActionId;
  label: string;
  icon: LucideIcon;
};

const actions: QuickActionItem[] = [
  { id: "new-file", label: "New file", icon: FilePlus },
  { id: "upload", label: "Upload", icon: Upload },
  { id: "share", label: "Share", icon: Share2 },
  { id: "settings", label: "Settings", icon: Settings },
];

/** A row of quiet ghost buttons, each with its icon before its text. */
export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;

  return (
    <div className="flex items-center gap-1">
      {actions.map((item) => (
        <Button key={item.id} variant="ghost" size="sm" icon={<item.icon />} onClick={() => onAction(item.id)}>
          {item.label}
        </Button>
      ))}
    </div>
  );
}
