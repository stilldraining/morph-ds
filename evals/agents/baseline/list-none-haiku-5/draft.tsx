"use client";

import * as React from "react";
import { FilePlus, Settings, Share2, Upload, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

type QuickAction = {
  id: QuickActionId;
  label: string;
  icon: LucideIcon;
};

const actions: QuickAction[] = [
  { id: "new-file", label: "New file", icon: FilePlus },
  { id: "upload", label: "Upload", icon: Upload },
  { id: "share", label: "Share", icon: Share2 },
  { id: "settings", label: "Settings", icon: Settings },
];

/** A row of quiet buttons, each with its icon before its text. */
export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {actions.map(({ id, label, icon }) => (
        <Button key={id} variant="ghost" size="sm" icon={<Icon icon={icon} />} onClick={() => onAction(id)}>
          {label}
        </Button>
      ))}
    </div>
  );
}
