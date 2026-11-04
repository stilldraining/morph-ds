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

export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;

  return (
    <div className="flex items-center gap-1">
      {actions.map(({ id, label, icon: Glyph }) => (
        <Button key={id} variant="ghost" size="sm" icon={<Glyph />} onClick={() => onAction(id)}>
          {label}
        </Button>
      ))}
    </div>
  );
}
