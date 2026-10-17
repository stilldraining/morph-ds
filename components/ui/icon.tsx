import * as React from "react";
import type { LucideIcon, LucideProps } from "lucide-react";

import { cn } from "@/lib/cn";

/** Icon sizes follow the spacing grid: 12, 16, 20 and 24px. */
const sizeClasses = {
  xs: "size-3",
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
} as const;

export type IconSize = keyof typeof sizeClasses;

export interface IconProps extends Omit<LucideProps, "size" | "ref"> {
  /** Any Lucide icon, e.g. `import { Search } from "lucide-react"`. */
  icon: LucideIcon;
  /** xs 12px, sm 16px (default, beside body text), md 20px, lg 24px. */
  size?: IconSize;
  /**
   * Accessible name, for an icon that carries meaning on its own. Omit it for an
   * icon beside visible text; the icon is then hidden from screen readers.
   */
  label?: string;
}

/**
 * The one way to render an icon. Colour comes from the surrounding text
 * (`currentColor`), so set it with a text token on the icon or its parent.
 */
export function Icon({ icon: Glyph, size = "sm", label, strokeWidth = 1.75, className, ...props }: IconProps) {
  return (
    <Glyph
      // Light strokes on a dark surface read heavier than they are, so the
      // stroke is a little thinner than Lucide's default of 2.
      strokeWidth={strokeWidth}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable="false"
      className={cn("shrink-0", sizeClasses[size], className)}
      {...props}
    />
  );
}
