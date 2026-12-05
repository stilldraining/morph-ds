import type { TargetAndTransition, Transition } from "motion/react";

import { duration, ease, staggerStep, type Curve, type DurationStep } from "./motion-tokens";

/*
 * Motion roles: the menu. Components animate only through these; product UI may
 * also use the box (spring, tween, duration, ease). The numbers come from
 * app/globals.css through the generated motion-tokens.ts; how far things travel
 * and how they combine is decided here, once, for every component.
 *
 * Two roles live in CSS instead: `state` is the transition-state utility, and
 * `loop` is animate-spin and animate-pulse.
 *
 * Reduced motion is handled by <MotionRoot>: transforms and layout animations
 * jump to their end and opacity still fades. Every role that moves something
 * large also fades it, so with reduced motion it fades in place instead.
 */

export { duration, ease, staggerStep };
export type { Curve, DurationStep };

/** A spring that arrives in `step` ms and settles without overshoot. */
export const spring = (step: DurationStep): Transition => ({
  type: "spring",
  visualDuration: duration[step],
  bounce: 0,
});

/** A timed animation on one of the system's curves. */
export const tween = (step: DurationStep, curve: Curve): Transition => ({
  type: "tween",
  duration: duration[step],
  ease: [...ease[curve]],
});

/** Delay for the nth sibling of a group that arrives together; the seventh and later wait no longer than the sixth. */
export const staggerDelay = (index: number) => Math.min(Math.max(index, 0), 5) * staggerStep;

/**
 * Timing that isn't movement, in milliseconds: how long to wait before something
 * appears (from the duration box), and how long a message stays to be read.
 */
export const timing = {
  /** A tooltip waits this long after hover or focus before it shows. Hiding is instant. */
  tooltipShow: duration[400] * 1000,
  /** Within this long of one tooltip closing, the next one shows at once, with no wait and no entrance. */
  tooltipSkip: duration[300] * 1000,
  /** Pointing at an item with a submenu opens the submenu after this long, so sweeping past doesn't open it. */
  menuSubOpen: duration[100] * 1000,
  /** Pointing at another item closes an open submenu after this long, so the pointer can cut across on its way to it. */
  menuSubClose: duration[150] * 1000,
  /** A loading button waits this long before its spinner shows, so a quick action never flashes one. */
  spinnerWait: duration[150] * 1000,
  /** Once shown, the spinner stays at least this long, so it's seen rather than flickered. */
  spinnerHold: duration[400] * 1000,
  /** After copying, the tick stays this long before the copy icon returns. */
  copied: 2000,
  /** A toast stays this long to be read. Hover, focus and a hidden page pause it. */
  toast: 5000,
  /** A toast with an action stays this long, so the action can be reached. An error stays until closed. */
  toastAction: 10000,
} as const;

/** The side of its trigger a floating element opens on, or the screen edge a panel belongs to. */
export type Side = "top" | "right" | "bottom" | "left";

type Offset = { x?: number | string; y?: number | string };

/** Moves `distance` back toward the trigger, for an element that opened on `side`. */
const towardTrigger = (side: Side, distance: number): Offset =>
  side === "bottom" ? { y: -distance } : side === "top" ? { y: distance } : side === "right" ? { x: -distance } : { x: distance };

/** Moves `distance` toward a screen edge. */
const towardEdge = (edge: Side, distance: number | string): Offset => {
  const negative = typeof distance === "number" ? -distance : `-${distance}`;
  return edge === "right" ? { x: distance } : edge === "left" ? { x: negative } : edge === "bottom" ? { y: distance } : { y: negative };
};

/** Spread onto a motion component: <motion.div {...motionRole.reveal("bottom")} />. */
export type Presence = {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  exit: TargetAndTransition;
};

export const motionRole = {
  /**
   * Buttons and anything acting as one: shrinks slightly while held, springs back on
   * release. Spread it on the element: <motion.button {...motionRole.press} />.
   * Inputs, rows and links stay colour only.
   */
  press: {
    whileTap: { scale: 0.97, transition: spring(100) },
    transition: spring(250),
  },

  /** Menus, popovers, tooltips and select lists: fade and grow from the trigger. */
  reveal: (side: Side = "bottom"): Presence => ({
    initial: { opacity: 0, scale: 0.96, ...towardTrigger(side, 4) },
    animate: { opacity: 1, scale: 1, x: 0, y: 0, transition: tween(150, "out") },
    exit: { opacity: 0, transition: tween(100, "in") },
  }),

  /** Dialogs and the command palette: rise from just below centre. Pair with `scrim`. */
  overlay: {
    initial: { opacity: 0, scale: 0.96, y: 8 },
    animate: { opacity: 1, scale: 1, y: 0, transition: spring(250) },
    exit: { opacity: 0, scale: 0.98, transition: tween(150, "in") },
  } satisfies Presence,

  /** The backdrop behind an overlay or a modal sheet. It clears with the sheet (250ms), not before it. */
  scrim: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: tween(200, "out") },
    exit: { opacity: 0, transition: tween(250, "in") },
  } satisfies Presence,

  /** Drawers, side panels and bottom sheets: slide in from their edge and back. */
  sheet: (edge: Side = "right"): Presence => ({
    initial: { opacity: 0, ...towardEdge(edge, "100%") },
    animate: { opacity: 1, x: 0, y: 0, transition: { default: spring(350), opacity: tween(150, "out") } },
    exit: { opacity: 0, ...towardEdge(edge, "100%"), transition: { default: tween(250, "in"), opacity: tween(250, "in") } },
  }),

  /**
   * Size and position changes: a panel growing, siblings making room, a highlight
   * travelling between options. Use as the transition of a `layout` or `layoutId`
   * element: <motion.div layout transition={motionRole.layout} />.
   */
  layout: spring(300),

  /**
   * Opacity changes inside a component: a label giving way to a spinner, one icon
   * swapping for another. Use as the transition of the fading element.
   */
  fade: tween(150, "out"),

  /**
   * At once, for something that changes out of sight (labels while a hidden sidebar arrives) or a
   * move reduced motion turns off (a height that grows). Not a move: write-ups don't list it.
   */
  instant: { duration: 0 } satisfies Transition,

  /**
   * A message that arrives in its own space under what it's about, such as a field's
   * error. The space opens first (`space`, on the element that grows); the message
   * follows (`text`), 4px from where it belongs, fading in as it settles. Leaving
   * reverses it: the message goes, and once it has gone the space closes (AnimatePresence, with
   * when: "afterChildren" on the closed space: Motion orders it, no code waits on an animation).
   * With reduced motion the space opens and closes at once and the message only fades.
   */
  message: {
    space: (open: boolean, reduce: boolean | null): TargetAndTransition => ({
      height: open ? "auto" : 0,
      transition: reduce ? { duration: 0 } : spring(300),
    }),
    text: {
      initial: { opacity: 0, y: -4 },
      animate: { opacity: 1, y: 0, transition: { ...tween(150, "out"), delay: duration[100] } },
      exit: { opacity: 0, y: -4, transition: tween(100, "in") },
    } satisfies Presence,
  },

  /** Toasts and banners that arrive unasked: slide in from their edge, drift out. */
  notify: (edge: Side = "right"): Presence => ({
    initial: { opacity: 0, ...towardEdge(edge, "100%") },
    animate: { opacity: 1, x: 0, y: 0, transition: { default: spring(400), opacity: tween(150, "out") } },
    exit: { opacity: 0, ...towardEdge(edge, 24), transition: tween(200, "in") },
  }),
};
