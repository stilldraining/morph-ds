"use client";

import { FilePlus, Share2, Settings, Upload, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type QuickAction = {
  id: "new-file" | "upload" | "share" | "settings";
  label: string;
  icon: LucideIcon;
};

const actions: QuickAction[] = [
  { id: "new-file", label: "New file", icon: FilePlus },
  { id: "upload", label: "Upload", icon: Upload },
  { id: "share", label: "Share", icon: Share2 },
  { id: "settings", label: "Settings", icon: Settings },
];

/** A row of quiet actions; each reports its id. */
export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {actions.map(({ id, label, icon: Glyph }) => (
        <Button key={id} variant="ghost" icon={<Glyph />} onClick={() => props.onAction(id)}>
          {label}
        </Button>
      ))}
    </div>
  );
}
