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

/** A row of quiet buttons, each with its icon before its text. */
export function QuickActions(props: { onAction: (id: string) => void }) {
  const { onAction } = props;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {actions.map((action) => (
        <Button
          key={action.id}
          variant="ghost"
          size="sm"
          icon={action.icon}
          onClick={() => onAction(action.id)}
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}
