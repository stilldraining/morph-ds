"use client";

import { cancelFrame, frame, frameData, MotionGlobalConfig } from "motion/react";

/*
 * The preview's slow motion: every animation on the page at a quarter of its speed.
 * Motion has no global speed setting. It can take its clock from us instead
 * (useManualTiming), so each frame this advances that clock by a quarter of the real time
 * that passed. Animations the browser runs itself (Motion's opacity fades, CSS colour
 * transitions) don't use that clock, so their playback rate is set to match.
 */
const SPEED = 0.25;
let on = false;
let last = 0;
let rate = 0;

const advance = () => {
  const now = performance.now();
  // Capped like Motion's own step, so a background tab doesn't leap ahead on return.
  const step = Math.min(now - last, 40) * SPEED;
  last = now;
  frameData.delta = step;
  frameData.timestamp += step;
};

const slowBrowserAnimations = () => {
  for (const animation of document.getAnimations()) if (animation.playbackRate !== SPEED) animation.playbackRate = SPEED;
  rate = requestAnimationFrame(slowBrowserAnimations);
};

export function setSlowMotion(next: boolean) {
  if (next === on) return;
  on = next;
  if (on) {
    last = performance.now();
    MotionGlobalConfig.useManualTiming = true;
    frame.setup(advance, true);
    slowBrowserAnimations();
  } else {
    cancelFrame(advance);
    MotionGlobalConfig.useManualTiming = false;
    cancelAnimationFrame(rate);
    for (const animation of document.getAnimations()) animation.playbackRate = 1;
  }
}
