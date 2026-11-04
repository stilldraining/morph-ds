"use client";

import * as React from "react";
import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = {
  id: QuickActionId;
  label: string;
  icon: IconElement;
};

/** The quiet row of actions. Ghost buttons keep the icons dim until pointed at. */
const actions: QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {actions.map((action) => (
        <Button key={action.id} variant="ghost" size="sm" icon={action.icon} onClick={() => onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
