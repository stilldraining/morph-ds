// morph-ds tooltip c916b98b. Its guide is tooltip.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { Tooltip as Base } from "@base-ui/react/tooltip";
import { animate, useReducedMotionConfig } from "motion/react";

import { lengthOf, sideOf, type Align } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import { motionRole, timing, type Side } from "@/lib/motion";
import { useTopModal } from "@/lib/overlays";
import { Kbd, type KeyName } from "@/components/ui/kbd";

/*
 * Base UI's Tooltip does the behaviour: the wait before it shows, and the next one showing at
 * once (through the Provider in MotionRoot); hover and keyboard focus, not a click; Esc; the
 * pointer crossing onto it; nothing on touch; and placement with flipping. This file is the
 * system's part: its API, its look, the description screen readers hear, and its motion.
 */

/** What the tooltip reads from its trigger: its label, and any description it already has. */
type TriggerProps = {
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

/** Its look: dark, a hairline, the overlay shadow; wraps at 240px whatever it sits inside. */
const surface =
  "flex max-w-60 items-center gap-2 rounded-inline border border-line-subtle bg-surface-4 px-2 py-1 text-start text-caption whitespace-normal text-fg-default shadow-level-4";

/** A tooltip that repeats the trigger's own label would be read twice, so it describes the trigger only when it adds something. */
function describedBy(trigger: TriggerProps, content: string, shortcut: TooltipProps["shortcut"], tipId: string) {
  const label = trigger["aria-label"] ?? trigger.label;
  const adds = content !== label || shortcut !== undefined;
  return adds ? [trigger["aria-describedby"], tipId].filter(Boolean).join(" ") : trigger["aria-describedby"];
}

/**
 * A short label for a control, shown on hover with a mouse or on keyboard focus.
 * Wraps its trigger: <Tooltip content="Copy" shortcut={["mod", "C"]}><Button ... /></Tooltip>.
 * It waits before showing and hides at once when the next one takes over; Esc closes it,
 * and the pointer can move onto it. Touch screens get no tooltip, so never put anything in
 * one that isn't also elsewhere.
 */
export function Tooltip({ content, shortcut, side = "top", align = "center", disabled = false, children }: TooltipProps) {
  const tipId = `${React.useId()}-tooltip`;
  const [open, setOpen] = React.useState(false);
  const actions = React.useRef<Base.Root.Actions | null>(null);
  // Base UI mounts the popup a moment after this renders (its portal comes first), so the
  // motion follows the element itself.
  const [popup, setPopup] = React.useState<HTMLDivElement | null>(null);
  const shown = React.useRef(false);
  const run = React.useRef(0);
  const reduce = useReducedMotionConfig();
  const modal = useTopModal();

  React.useLayoutEffect(() => {
    if (!popup) return;
    const current = ++run.current;
    // Taking over from a neighbour within the skip window, Base UI marks both tooltips
    // data-instant="delay": no entrance, and the old one goes at once. The mark arrives a
    // frame after the change, so it's read then.
    const instant = () => popup.getAttribute("data-instant") === "delay";
    if (!open) {
      if (!shown.current) return;
      shown.current = false;
      const frame = requestAnimationFrame(() => {
        if (instant()) return actions.current?.unmount();
        const { transition: leave, ...to } = motionRole.reveal(sideOf(popup, "top")).exit;
        animate(popup, to, leave).then(() => {
          if (current === run.current) actions.current?.unmount();
        });
      });
      return () => cancelAnimationFrame(frame);
    }
    shown.current = true;
    popup.style.opacity = "0";
    // Base UI keeps the popup hidden until it's placed; the entrance waits for that, so it
    // knows the side it landed on.
    let frame = requestAnimationFrame(function start() {
      const positioner = popup.parentElement;
      if (positioner && getComputedStyle(positioner).opacity === "0") {
        frame = requestAnimationFrame(start);
        return;
      }
      const reveal = motionRole.reveal(sideOf(popup, "top"));
      const { transition: enter, ...to } = reveal.animate;
      if (instant()) animate(popup, to, enter).complete();
      else if (reduce) {
        // Reduced motion: it fades in where it will rest.
        animate(popup, { x: 0, y: 0, scale: 1 }, enter).complete();
        animate(popup, { opacity: [0, 1] }, enter);
      } else {
        const from = reveal.initial as Record<string, unknown>;
        animate(popup, Object.fromEntries(Object.entries(to).map(([key, value]) => [key, [from[key] ?? value, value]])), enter);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [open, popup, reduce]);

  const trigger = React.cloneElement(children, { "aria-describedby": disabled ? children.props["aria-describedby"] : describedBy(children.props, content, shortcut, tipId) });

  return (
    <Base.Root
      open={open}
      disabled={disabled}
      actionsRef={actions}
      onOpenChange={(next, details) => {
        // Closing waits for the fade: Base UI keeps the tooltip until the motion calls unmount.
        if (!next) details.preventUnmountOnClose();
        setOpen(next);
      }}
    >
      <Base.Trigger render={trigger} delay={timing.tooltipShow} />
      {/* Kept in the page while hidden, so the trigger's description is always there to read.
          Inside an open sheet it renders into the sheet's layer, so it counts as part of it. */}
      <Base.Portal keepMounted container={modal?.element}>
        <Base.Positioner side={side} align={align} sideOffset={() => lengthOf("--anchor-gap")} className="z-tooltip">
          <Base.Popup
            ref={setPopup}
            id={tipId}
            role="tooltip"
            // The entrance grows from the trigger's middle, on the side it landed.
            style={{ transformOrigin: "var(--transform-origin)" }}
            // An invisible margin bridges the gap, so the pointer can cross onto the tooltip.
            className={cn(surface, "before:absolute before:-inset-2")}
          >
            <span>{content}</span>
            {shortcut && <Kbd keys={shortcut} size="sm" />}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

/** A tooltip held open beside its trigger, drawn without Base UI. Only for docs and tests; product UI uses Tooltip. */
export function TooltipPreview({ content, shortcut, children }: Pick<TooltipProps, "content" | "shortcut" | "children">) {
  return (
    <>
      {children}
      <span role="tooltip" className={surface}>
        <span>{content}</span>
        {shortcut && <Kbd keys={shortcut} size="sm" />}
      </span>
    </>
  );
}
