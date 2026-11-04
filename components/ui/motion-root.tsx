"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";

import { timing } from "@/lib/motion";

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
 * fade. `reduce` also sets data-motion="reduce" on <html> for the CSS loops. It also
 * groups the tooltips: the first waits before showing, and within a moment of one closing
 * the next shows at once. And it's the app's own stacking context (isolate), as Base UI asks,
 * so menus, sheets, tooltips and toasts always open above the page, whatever z-index the
 * page uses.
 */
export function MotionRoot({ children, reduce = false }: MotionRootProps) {
  useEffect(() => {
    const html = document.documentElement;
    if (reduce) html.dataset.motion = "reduce";
    else delete html.dataset.motion;
  }, [reduce]);

  return (
    <MotionConfig reducedMotion={reduce ? "always" : "user"}>
      <Tooltip.Provider delay={timing.tooltipShow} timeout={timing.tooltipSkip}>
        <div className="isolate">{children}</div>
      </Tooltip.Provider>
    </MotionConfig>
  );
}
