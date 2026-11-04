"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = {
  id: QuickActionId;
  label: string;
  icon: IconElement;
};

const quickActions: readonly QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

/** A row of quiet actions, each named by its text with its icon before it. */
export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      {quickActions.map((action) => (
        <Button key={action.id} variant="ghost" icon={action.icon} onClick={() => props.onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
