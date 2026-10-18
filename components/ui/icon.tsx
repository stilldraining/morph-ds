import * as React from "react";
import type { LucideIcon, LucideProps } from "lucide-react";

import { cn } from "@/lib/cn";

/**
 * "text" (the default) sizes the icon from the line it sits on. The rest are for
 * icons with no text beside them: xs 12, sm 16, md 20, lg 24, xl 32, 2xl 48.
 */
const sizeClasses = {
  text: undefined,
  xs: "icon-xs",
  sm: "icon-sm",
  md: "icon-md",
  lg: "icon-lg",
  xl: "icon-xl",
  "2xl": "icon-2xl",
} as const;

export type IconSize = keyof typeof sizeClasses;

export interface IconProps
  extends Omit<LucideProps, "size" | "ref" | "strokeWidth" | "absoluteStrokeWidth" | "nonScalingStroke"> {
  /** Any Lucide icon, e.g. `import { Search } from "lucide-react"`. */
  icon: LucideIcon;
  /**
   * Leave it out beside text: the icon sizes itself from the line. Set it only
   * for an icon that stands alone (an icon-only button, an empty state).
   */
  size?: IconSize;
  /**
   * Accessible name, for an icon that carries meaning on its own. Omit it for an
   * icon beside visible text; the icon is then hidden from screen readers.
   */
  label?: string;
  /** Arrows and chevrons that mean forward or back: flipped in right-to-left languages. */
  directional?: boolean;
}

/**
 * The one way to render an icon. Size, stroke and alignment come from the `icon`
 * utility in globals.css; colour comes from the surrounding text (`currentColor`).
 */
export function Icon({ icon: Glyph, size = "text", label, directional = false, className, ...props }: IconProps) {
  return (
    <Glyph
      // Strokes keep the thickness the icon utility sets, at any size.
      nonScalingStroke
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable="false"
      className={cn("icon", sizeClasses[size], directional && "rtl:-scale-x-100", className)}
      {...props}
    />
  );
}
