"use client";

import { cancelFrame, frame, frameData, MotionGlobalConfig } from "motion/react";

/*
 * The preview's slow motion: the components on the stage at a quarter of their speed, and
 * nothing else. Motion has no speed setting. It can take its clock from us instead
 * (useManualTiming), so each frame this advances that clock by a quarter of the real time
 * that passed. That clock is the whole page's, so the stage gives its own controls reduced
 * motion while it's on: their moves jump instead of crawling (stage.tsx). Animations the
 * browser runs itself (Motion's opacity fades, CSS colour transitions) don't use that clock,
 * so their playback rate is set to match, but only for the components': anything inside a
 * stage's component, a sheet or a toast, or a menu or tooltip the component opened. The
 * stage's dock, rail and code keep their speed.
 *
 * Each stage asks for it by its own id, so on a page of many stages one turning it off
 * doesn't end another's.
 */
const SPEED = 0.25;
const asking = new Set<string>();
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

/** A menu or tooltip belongs to whoever opened it, decided once, so its closing fade agrees with its opening. */
const popupOwner = new WeakMap<Element, boolean>();

/** Whether an element belongs to a component on a stage rather than to the stage's own controls. */
function onStage(target: Element): boolean {
  if (target.closest("[data-stage-component], [role=dialog], [data-toast]")) return true;
  const popup = target.closest("[role=tooltip], [role=menu]");
  if (!popup) return false;
  let mine = popupOwner.get(popup);
  if (mine === undefined) {
    mine = !!document.querySelector("[data-stage-component] [data-popup-open]");
    popupOwner.set(popup, mine);
  }
  return mine;
}

const slowBrowserAnimations = () => {
  for (const animation of document.getAnimations()) {
    const target = animation.effect instanceof KeyframeEffect ? animation.effect.target : null;
    const speed = target && onStage(target) ? SPEED : 1;
    if (animation.playbackRate !== speed) animation.playbackRate = speed;
  }
  rate = requestAnimationFrame(slowBrowserAnimations);
};

/*
 * The motion audit's clock (tests/motion/audit.mjs): frozen, then stepped in whole milliseconds,
 * so each frame it samples is at an exact time and sampling can't skew the motion. Motion's own
 * animations run on its manual clock; the browser's (Motion's opacity, CSS transitions) are paused
 * and moved on by the same step, so both keep the path people get. Nothing on the page calls it.
 */
let owed = 0;
const held = new WeakSet<Animation>();
const advanceFrozen = () => {
  frameData.delta = owed;
  frameData.timestamp += owed;
  owed = 0;
};
// A browser animation that starts while the clock is frozen waits at its start for the next step.
const holdNew = () => {
  for (const animation of document.getAnimations())
    if (!held.has(animation)) {
      held.add(animation);
      animation.pause();
      animation.currentTime = 0;
    }
  rate = requestAnimationFrame(holdNew);
};
const nextFrames = () => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
// Motion dates each browser animation it starts to its own clock (startTime). Frozen, that time lies
// far behind the browser's, so the browser would count the animation as finished at once. While
// frozen, a new browser animation starts now and is moved on only by step(); its start reads back
// in frozen time, so Motion's own sums (where an interrupted animation has got to) still agree.
const startNow = (animation: Animation) => {
  held.add(animation);
  animation.pause();
  animation.currentTime = 0;
  Object.defineProperty(animation, "startTime", {
    configurable: true,
    get: () => frameData.timestamp - (Number(animation.currentTime) || 0),
    set: () => {},
  });
  return animation;
};
const auditClock = {
  freeze() {
    MotionGlobalConfig.useManualTiming = true;
    frame.setup(advanceFrozen, true);
    const native = Element.prototype.animate;
    Element.prototype.animate = function (this: Element, ...args: Parameters<Element["animate"]>) {
      return startNow(native.apply(this, args));
    };
    for (const animation of document.getAnimations()) {
      held.add(animation);
      animation.pause();
    }
    holdNew();
  },
  async step(ms: number) {
    owed += ms;
    for (const animation of document.getAnimations()) {
      // One the clock hasn't seen started just now. (Motion dates an animation it starts inside its
      // own frame to that frame's time, which on a frozen clock lies far behind the browser's, so
      // left alone it would count as long finished and end in one step.)
      if (!held.has(animation)) {
        held.add(animation);
        animation.pause();
        animation.currentTime = 0;
      }
      animation.pause();
      const end = animation.effect?.getComputedTiming().endTime;
      const at = (Number(animation.currentTime) || 0) + ms;
      if (typeof end === "number" && Number.isFinite(end) && at >= end) animation.finish();
      else animation.currentTime = at;
    }
    await nextFrames();
  },
  /** Runs the clock on until nothing is moving, for setting up a change. */
  async run(ms: number) {
    for (let t = 0; t < ms; t += 16) await auditClock.step(16);
  },
};
if (typeof window !== "undefined") (window as unknown as { __auditClock: typeof auditClock }).__auditClock = auditClock;

export function setSlowMotion(stage: string, next: boolean) {
  const was = asking.size > 0;
  if (next) asking.add(stage);
  else asking.delete(stage);
  const on = asking.size > 0;
  if (on === was) return;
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
