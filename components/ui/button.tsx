import * as React from "react";

import { cn } from "@/lib/cn";

const variantClasses = {
  primary: "bg-action text-action-fg hover:bg-action-hover",
  secondary: "bg-surface-raised text-fg hover:bg-brand-200 dark:hover:bg-brand-700",
  ghost: "bg-transparent text-fg hover:bg-surface-raised",
  destructive: "bg-danger-solid text-white hover:opacity-90",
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
        "inline-flex cursor-pointer items-center justify-center rounded-md font-medium",
        "transition-colors duration-200 ease-out-smooth",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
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
