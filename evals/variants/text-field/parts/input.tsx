"use client";

// Stand-in for the agent API test (evals/agents.mjs): the parts API, with shadcn's names. Its
// types are the API; it draws a plain field and is not the component that will ship.
import * as React from "react";

import type { IconElement } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

export type InputSize = "sm" | "md" | "lg";

export type InputProps = Omit<React.ComponentProps<"input">, "size" | "prefix"> & {
  /** The control height: sm 32, md 40 (the default), lg 48, matching the Button's sizes. */
  size?: InputSize;
  /** An icon before the text, as an element: icon={<Search />}. */
  icon?: IconElement;
  /** Text shown inside the field, before what's typed: "https://". */
  prefix?: string;
  /** Text shown inside the field, after what's typed: "kg". */
  suffix?: string;
  /** One action at the end: a ghost xs icon Button, such as Clear. */
  action?: React.ReactElement;
};

const heights: Record<InputSize, string> = { sm: "h-control-sm", md: "h-control-md", lg: "h-control-lg" };

/** One line of text. Put it in a Field with a FieldLabel; on its own it needs aria-label. */
export function Input({ size = "md", icon, prefix, suffix, action, className, ...props }: InputProps) {
  return (
    <div className={cn("flex items-center gap-related rounded-control border border-line-strong bg-surface-2 px-3", heights[size], className)}>
      {icon}
      {prefix ? <span className="text-body-sm text-fg-tertiary">{prefix}</span> : null}
      <input className="min-w-0 flex-1 bg-transparent text-body-sm text-fg-default outline-none" {...props} />
      {suffix ? <span className="text-body-sm text-fg-tertiary">{suffix}</span> : null}
      {action}
    </div>
  );
}
