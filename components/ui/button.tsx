import * as React from "react";

import { cn } from "@/lib/cn";

/*
 * Controls sit at level 2 and step up one level on hover and two on press.
 * Filled variants brighten instead, and carry level-0 text.
 */
const variantClasses = {
  primary: "bg-action text-action-fg hover:bg-action-hover active:bg-brand-500",
  secondary:
    "border-surface-3 bg-surface-2 text-foreground-primary hover:bg-surface-3 active:bg-surface-4",
  ghost: "bg-transparent text-foreground-primary hover:bg-surface-2 active:bg-surface-3",
  destructive: "bg-danger text-surface-0 hover:bg-danger-hover active:bg-danger/80",
} as const;

const sizeClasses = {
  sm: "h-8 gap-1.5 px-3 text-sm",
  md: "h-10 gap-2 px-4 text-base",
  lg: "h-12 gap-2 px-6 text-lg",
} as const;

export interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: keyof typeof variantClasses;
  size?: keyof typeof sizeClasses;
  /** Disables the button and announces it as busy while an action runs. */
  isLoading?: boolean;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-md border border-transparent font-medium",
        "transition-elevation",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-interactive-focus",
        "disabled:pointer-events-none disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="size-4 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin"
        />
      )}
      {children}
    </button>
  );
}
