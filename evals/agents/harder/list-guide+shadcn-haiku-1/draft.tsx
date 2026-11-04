"use client";

import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickActionId = "new-file" | "upload" | "share" | "settings";

const actions: { id: QuickActionId; label: string; icon: IconElement }[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    <div className="flex items-center gap-1">
      {actions.map(({ id, label, icon }) => (
        <Button key={id} variant="ghost" size="sm" icon={icon} onClick={() => props.onAction(id)}>
          {label}
        </Button>
      ))}
    </div>
  );
}
