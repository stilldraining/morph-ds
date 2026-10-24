"use client";

import * as React from "react";
import { motion } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole } from "@/lib/motion";
import { Icon, type IconElement } from "@/components/ui/icon";

export type SegmentedControlSize = "sm" | "md" | "lg";

export type SegmentedControlOption<V extends string> = {
  value: V;
  /** Shown, or read out when the option is icon only. */
  label: string;
  icon?: IconElement;
  /** Show the icon alone; the label is still read out. */
  iconOnly?: boolean;
  /** Read out instead of a short label: "Small" for an option labelled S. */
  spokenLabel?: string;
  disabled?: boolean;
};

export type SegmentedControlProps<V extends string> = Omit<React.ComponentProps<"div">, "onChange" | "children"> & {
  /** Names the group for screen readers: "Package manager". */
  label: string;
  /** The chosen option's value. Set it from onValueChange. */
  value: V;
  /** Called with the new value when an option is chosen. */
  onValueChange: (value: V) => void;
  /** Two to five options. */
  options: readonly SegmentedControlOption<V>[];
  /** The control heights, matching Button: sm 32, md 40, lg 48. */
  size?: SegmentedControlSize;
  /** Split the full width equally between the options. */
  fullWidth?: boolean;
  /** No track, for a toolbar whose own surface holds it. The options keep their size, so it is 4px shorter. */
  plain?: boolean;
  /** No option can be chosen. To turn off one option, set disabled on that option. */
  disabled?: boolean;
};

/** Each size is a control height: the track's 2px inset plus the option. */
const sizes: Record<SegmentedControlSize, { item: string; square: string; text: string; gap: string }> = {
  sm: { item: "h-7 px-3", square: "w-7 px-0", text: "text-label-md", gap: "gap-1.5" },
  md: { item: "h-9 px-4", square: "w-9 px-0", text: "text-label-md", gap: "gap-2" },
  lg: { item: "h-11 px-5", square: "w-11 px-0", text: "text-label-lg", gap: "gap-2" },
};

/**
 * One choice out of a few, all visible at once. Behaves as a radio group: Tab lands
 * on the chosen option, the arrow keys move and choose. The chosen option sits on a
 * raised pill that travels to the new choice on the layout role; with reduced motion
 * it jumps.
 */
export function SegmentedControl<V extends string>({
  label,
  value,
  onValueChange,
  options,
  size = "sm",
  fullWidth = false,
  plain = false,
  disabled = false,
  className,
  ...props
}: SegmentedControlProps<V>) {
  const pill = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const s = sizes[size];
  const usable = (i: number) => !disabled && !options[i]?.disabled;
  const chosen = options.findIndex((o) => o.value === value);
  // The one option Tab lands on: the chosen one, or the first usable one.
  const tabStop = chosen >= 0 && usable(chosen) ? chosen : options.findIndex((_, i) => usable(i));

  const move = (from: number, step: number) => {
    for (let n = 1; n <= options.length; n++) {
      const i = (from + step * n + options.length * n) % options.length;
      if (usable(i)) {
        onValueChange(options[i].value);
        refs.current[i]?.focus();
        return;
      }
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-disabled={disabled || undefined}
      className={cn("inline-flex rounded-control", plain ? "gap-0.5" : "bg-lift p-0.5", fullWidth && "flex w-full", className)}
      {...props}
    >
      {options.map((option, i) => {
        const on = option.value === value;
        const live = usable(i);
        // An icon, or a single letter (S, M, L), sits in a square.
        const square = option.iconOnly || [...option.label].length === 1;
        return (
          <button
            key={option.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={option.spokenLabel ?? (option.iconOnly ? option.label : undefined)}
            disabled={!live}
            tabIndex={i === tabStop ? 0 : -1}
            onClick={() => live && onValueChange(option.value)}
            onKeyDown={(event) => {
              const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
              if (!step) return;
              event.preventDefault();
              move(i, step);
            }}
            className={cn(
              "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control whitespace-nowrap transition-state focus-ring touch-target",
              s.item,
              s.text,
              square && s.square,
              fullWidth && "flex-1",
              !live ? "cursor-not-allowed text-fg-disabled" : on ? "text-fg-default" : "text-fg-secondary hover:text-fg-default",
              // Without a track, pointing at an option lights it like a toolbar button.
              plain && live && !on && "hover:bg-lift-hover",
            )}
          >
            {on && (
              <motion.span
                aria-hidden
                layoutId={pill}
                transition={motionRole.layout}
                className="absolute inset-0 rounded-control border border-line-subtle bg-lift-pressed shadow-level-1"
              />
            )}
            <span className={cn("relative inline-flex items-center", s.gap)}>
              {option.icon && <Icon icon={option.icon} size={option.iconOnly ? (size === "lg" ? "md" : "sm") : "text"} />}
              {!option.iconOnly && option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
