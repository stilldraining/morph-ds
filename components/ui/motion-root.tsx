"use client";

import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";

type MotionRootProps = {
  children: ReactNode;
  /**
   * Force reduced motion whatever the device says, for an in-app setting. When
   * false, the device's own Reduced Motion setting decides.
   */
  reduce?: boolean;
};

/**
 * Wrap the whole app in this once, in the root layout. It sets the system's
 * reduced-motion policy: with Reduced Motion on, transforms and layout animations
 * jump to their end while opacity and colour still change, so movement becomes a
 * fade. `reduce` also sets data-motion="reduce" on <html> for the CSS loops.
 */
export function MotionRoot({ children, reduce = false }: MotionRootProps) {
  useEffect(() => {
    const html = document.documentElement;
    if (reduce) html.dataset.motion = "reduce";
    else delete html.dataset.motion;
  }, [reduce]);

  return <MotionConfig reducedMotion={reduce ? "always" : "user"}>{children}</MotionConfig>;
}
