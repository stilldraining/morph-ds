// morph-ds tooltip 2dda0162. Its guide is tooltip.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { Tooltip as Base } from "@base-ui/react/tooltip";
import { useReducedMotionConfig } from "motion/react";

import { lengthOf, type Align } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import { timing, type Side } from "@/lib/motion";
import { useTopModal } from "@/lib/overlays";
import { Kbd, type KeyName } from "@/components/ui/kbd";

/*
 * Base UI's Tooltip does the behaviour: the wait before it shows, and the next one showing at
 * once (through the Provider in MotionRoot); hover and keyboard focus, not a click; Esc; the
 * pointer crossing onto it; nothing on touch; and placement with flipping. It also runs its
 * motion: the reveal role in CSS (app/globals.css), which Base UI's own marks switch on and
 * off, waiting for the fade before it hides the tooltip. This file is the system's part: its
 * API, its look and the description screen readers hear.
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
  const modal = useTopModal();
  // Reduced motion as Motion has it (the device's, or MotionRoot's in-app setting): the popup's CSS role reads it from data-reduce.
  const reduce = useReducedMotionConfig();

  const trigger = React.cloneElement(children, { "aria-describedby": disabled ? children.props["aria-describedby"] : describedBy(children.props, content, shortcut, tipId) });

  return (
    <Base.Root disabled={disabled}>
      <Base.Trigger render={trigger} delay={timing.tooltipShow} />
      {/* Kept in the page while hidden, so the trigger's description is always there to read.
          Inside an open sheet it renders into the sheet's layer, so it counts as part of it. */}
      <Base.Portal keepMounted container={modal?.element}>
        <Base.Positioner side={side} align={align} sideOffset={() => lengthOf("--anchor-gap")} className="z-tooltip">
          <Base.Popup
            id={tipId}
            data-reduce={reduce || undefined}
            role="tooltip"
            // The reveal role: it grows from the trigger on the side it landed and fades out; taking
            // over from a neighbour it's just there. An invisible margin bridges the gap, so the
            // pointer can cross onto the tooltip.
            className={cn(surface, "motion-reveal before:absolute before:-inset-2")}
          >
            <span>{content}</span>
            {shortcut && <Kbd keys={shortcut} />}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

/**
 * A tooltip held open beside its trigger, drawn without Base UI. Only for docs and tests;
 * product UI uses Tooltip.
 */
export function TooltipPreview({ content, shortcut, children }: Pick<TooltipProps, "content" | "shortcut" | "children">) {
  return (
    <>
      {children}
      <span role="tooltip" className={surface}>
        <span>{content}</span>
        {shortcut && <Kbd keys={shortcut} />}
      </span>
    </>
  );
}
