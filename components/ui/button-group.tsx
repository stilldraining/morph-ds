// morph-ds button-group a6f886bd. Its guide is button-group.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { ButtonGroupContext } from "@/components/ui/button";

export type ButtonGroupProps = {
  /** Names the group for screen readers: "Copy for an AI". */
  label: string;
  /** Buttons of one variant and one size: secondary, primary or danger. A menu's trigger Button can be one. */
  children: React.ReactNode;
  className?: string;
};

/**
 * Buttons that belong together, joined into one control: a split button (an action and its
 * menu) or a few related actions. Shares one outline with a quiet line at each join. Its
 * parts press with colour only, so the joins never open.
 */
export function ButtonGroup({ label, children, className }: ButtonGroupProps) {
  return (
    <ButtonGroupContext value={true}>
      <div role="group" aria-label={label} className={cn("button-group", className)}>
        {children}
      </div>
    </ButtonGroupContext>
  );
}
