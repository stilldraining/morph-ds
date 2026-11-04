"use client";

import * as React from "react";
import { FilePlus, Settings, Share2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { IconElement } from "@/components/ui/icon";

type QuickAction = {
  id: "new-file" | "upload" | "share" | "settings";
  label: string;
  icon: IconElement;
};

const actions: QuickAction[] = [
  { id: "new-file", label: "New file", icon: <FilePlus /> },
  { id: "upload", label: "Upload", icon: <Upload /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

/** A row of quiet actions; each reports its id through onAction. */
export function QuickActions(props: { onAction: (id: string) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-related">
      {actions.map((action) => (
        <Button key={action.id} variant="ghost" icon={action.icon} onClick={() => props.onAction(action.id)}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
