"use client";

import * as React from "react";
import { useAnimate, useReducedMotionConfig } from "motion/react";

import { anchorSupported, placeFallback, setAnchor, sideOf, type Align } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import { motionRole, timing, type Side } from "@/lib/motion";
import { Kbd, type KeyName } from "@/components/ui/kbd";

/** What the tooltip needs from its trigger: a ref, the events it listens to, and its label. */
type TriggerProps = {
  ref?: React.Ref<HTMLElement>;
  onPointerEnter?: React.PointerEventHandler<HTMLElement>;
  onPointerLeave?: React.PointerEventHandler<HTMLElement>;
  onPointerDown?: React.PointerEventHandler<HTMLElement>;
  onFocus?: React.FocusEventHandler<HTMLElement>;
  onBlur?: React.FocusEventHandler<HTMLElement>;
  "aria-describedby"?: string;
  "aria-label"?: string;
  /** Button's label, for an icon-only button. */
  label?: string;
};

export type TooltipProps = {
  /** A few words of plain text: what the control does, or its full name. */
  content: string;
  /** A keyboard shortcut for the same action, shown after the text: ["mod", "C"]. */
  shortcut?: readonly (KeyName | (string & {}))[];
  /** The side it opens on; it flips to the opposite side when there is no room. */
  side?: Side;
  /** Above or below, which end it lines up with: centred (default), or along the trigger's start or end edge, for a wide trigger whose text starts at its edge. */
  align?: Align;
  /** One element that takes focus: a Button, a link, an input. */
  children: React.ReactElement<TriggerProps>;
  /** Never shows, while the trigger's own label is in view (a sidebar item outside the rail). Kept mounted, so the trigger isn't rebuilt when it turns on. */
  disabled?: boolean;
};

const placement: Record<Side, string> = {
  top: "anchor-top",
  right: "anchor-right",
  bottom: "anchor-bottom",
  left: "anchor-left",
};
/** Above or below, lined up with the trigger's start or end edge (the same placements the Menu uses). */
const aligned: Partial<Record<Side, Record<"start" | "end", string>>> = {
  top: { start: "anchor-top-start", end: "anchor-top-end" },
  bottom: { start: "anchor-bottom-start", end: "anchor-bottom-end" },
};

/**
 * Shared by every tooltip on the page: one shows at a time, and moving to another
 * trigger soon after one closes shows the next at once.
 */
const group = { close: null as null | (() => void), closedAt: -Infinity };

const setRef = <T,>(ref: React.Ref<T> | undefined, value: T) => {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
};

/**
 * A short label for a control, shown on hover with a mouse or on keyboard focus.
 * Wraps its trigger: <Tooltip content="Copy" shortcut={["mod", "C"]}><Button ... /></Tooltip>.
 * It opens in the browser's top layer, placed by CSS anchor positioning. It waits
 * before showing and hides at once; Esc closes it, and the pointer can move onto it.
 * Touch screens get no tooltip, so never put anything in one that isn't also elsewhere.
 */
export function Tooltip({ content, shortcut, side = "top", align = "center", disabled = false, children }: TooltipProps) {
  const id = React.useId();
  const tipId = `${id}-tooltip`;
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const reduce = useReducedMotionConfig();
  const triggerRef = React.useRef<HTMLElement | null>(null);
  // Hover and focus each keep it open; dismissed holds it closed after Esc or a press until both end.
  const s = React.useRef({ hover: false, focus: false, dismissed: false, shown: false, run: 0, timer: 0, close: () => {}, cleanup: () => {} });

  function show(instant: boolean) {
    const tip = scope.current;
    const t = triggerRef.current;
    if (!tip || !t || s.current.shown) return;
    group.close?.();
    s.current.close = () => hide(true);
    group.close = s.current.close;
    s.current.shown = true;
    s.current.run++;

    setAnchor(t, tip, `--tooltip-${id.replace(/[^\w-]/g, "")}`);
    if (!instant) tip.style.opacity = "0";
    if (!tip.matches(":popover-open")) tip.showPopover();
    const placed = anchorSupported() ? sideOf(t, tip, side) : placeFallback(t, tip, side, align);

    const reveal = motionRole.reveal(placed);
    const { transition: enter, ...to } = reveal.animate;
    // complete() jumps straight to the end: no entrance while warm.
    if (instant) animate(tip, to, enter).complete();
    else if (reduce) {
      // Reduced motion: it fades in where it will rest.
      animate(tip, { x: 0, y: 0, scale: 1 }, enter).complete();
      animate(tip, { opacity: [0, 1] }, enter);
    } else {
      const from = reveal.initial as Record<string, unknown>;
      const keyframes = Object.fromEntries(Object.entries(to).map(([key, value]) => [key, [from[key] ?? value, value]]));
      animate(tip, keyframes, enter);
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      s.current.dismissed = true;
      hide(false);
    };
    // Without anchor positioning it can't follow its trigger, so a scroll closes it.
    const onScroll = () => hide(true);
    document.addEventListener("keydown", onKey);
    if (!anchorSupported()) window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    s.current.cleanup = () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, { capture: true });
    };
  }

  function hide(instant: boolean) {
    window.clearTimeout(s.current.timer);
    const tip = scope.current;
    if (!tip || !s.current.shown) return;
    s.current.shown = false;
    s.current.cleanup();
    if (group.close === s.current.close) group.close = null;
    group.closedAt = performance.now();
    const run = ++s.current.run;
    const close = () => {
      if (run === s.current.run && tip.matches(":popover-open")) tip.hidePopover();
    };
    if (instant) return close();
    const { transition: leave, ...to } = motionRole.reveal(side).exit;
    animate(tip, to, leave).then(close);
  }

  /** Hover or focus began: show after the wait, or at once if another tooltip just closed. */
  function want() {
    window.clearTimeout(s.current.timer);
    if (disabled || s.current.dismissed || s.current.shown) return;
    const warm = group.close !== null || performance.now() - group.closedAt < timing.tooltipSkip;
    if (warm) show(true);
    else s.current.timer = window.setTimeout(() => show(false), timing.tooltipShow);
  }

  /** Hover or focus ended. Waits a tick, so moving from the trigger onto the tooltip keeps it open. */
  function release() {
    window.clearTimeout(s.current.timer);
    s.current.timer = window.setTimeout(() => {
      if (s.current.hover || s.current.focus) return;
      s.current.dismissed = false;
      hide(false);
    }, 0);
  }

  // Switched off while showing: it goes at once.
  React.useEffect(() => {
    if (disabled) hide(true);
  });

  React.useEffect(() => {
    const state = s.current;
    return () => {
      window.clearTimeout(state.timer);
      state.cleanup();
      if (group.close === state.close) group.close = null;
    };
  }, []);

  const child = children.props;
  const label = child["aria-label"] ?? child.label;
  // A tooltip that repeats the trigger's own label would be read twice.
  const describes = !disabled && (content !== label || shortcut !== undefined);

  const trigger = React.cloneElement(children, {
    ref: (el: HTMLElement | null) => {
      triggerRef.current = el;
      setRef(child.ref, el);
    },
    "aria-describedby": describes ? [child["aria-describedby"], tipId].filter(Boolean).join(" ") : child["aria-describedby"],
    onPointerEnter: (event: React.PointerEvent<HTMLElement>) => {
      child.onPointerEnter?.(event);
      if (event.pointerType === "touch") return;
      s.current.hover = true;
      want();
    },
    onPointerLeave: (event: React.PointerEvent<HTMLElement>) => {
      child.onPointerLeave?.(event);
      s.current.hover = false;
      release();
    },
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      child.onPointerDown?.(event);
      s.current.dismissed = true;
      hide(false);
    },
    onFocus: (event: React.FocusEvent<HTMLElement>) => {
      child.onFocus?.(event);
      if (!event.currentTarget.matches(":focus-visible")) return;
      s.current.focus = true;
      want();
    },
    onBlur: (event: React.FocusEvent<HTMLElement>) => {
      child.onBlur?.(event);
      s.current.focus = false;
      release();
    },
  });

  return (
    <>
      {trigger}
      <span
        ref={scope}
        id={tipId}
        role="tooltip"
        popover="manual"
        onPointerEnter={() => {
          s.current.hover = true;
        }}
        onPointerLeave={() => {
          s.current.hover = false;
          release();
        }}
        className={cn(
          // Wraps at 240px whatever it sits inside: it inherits white-space from its trigger's parents.
          "hidden max-w-60 items-center gap-2 overflow-visible rounded-inline border border-line-subtle bg-surface-4 px-2 py-1 text-start text-caption whitespace-normal text-fg-default shadow-level-4 open:flex",
          // An invisible margin bridges the gap, so the pointer can cross onto the tooltip.
          "before:absolute before:-inset-2",
          (align !== "center" && aligned[side]?.[align]) || placement[side],
        )}
      >
        <span>{content}</span>
        {shortcut && <Kbd keys={shortcut} size="sm" />}
      </span>
    </>
  );
}
