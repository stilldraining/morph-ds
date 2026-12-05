"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";

import { Toaster } from "@/components/ui/toast";

const subscribe = (onChange: () => void) => {
  const watch = new MutationObserver(onChange);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => watch.disconnect();
};
const reduced = () => document.documentElement.dataset.motion === "reduce";

/*
 * The docs' toast stack. A stage's Reduced motion switch is MotionRoot's in-app setting, given
 * to the component on the stage; toasts render once, outside every stage, so this follows the
 * mark that setting puts on <html> instead. In an app the one MotionRoot holds the Toaster too.
 */
export function StageToaster() {
  const reduce = React.useSyncExternalStore(subscribe, reduced, () => false);
  return (
    <MotionConfig reducedMotion={reduce ? "always" : "user"}>
      <Toaster />
    </MotionConfig>
  );
}
