"use client";

import * as React from "react";
import { CircleAlert, CircleCheck, TriangleAlert, X, type LucideIcon } from "lucide-react";
import { createPortal } from "react-dom";
import { motion, useReducedMotionConfig } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole, timing } from "@/lib/motion";
import { useTopModal } from "@/lib/overlays";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export type ToastKind = "default" | "success" | "warning" | "error";

export type ToastOptions = {
  /** A second line, in secondary text. */
  description?: string;
  /**
   * One quick action, such as Undo. It must be safe to miss, and possible somewhere
   * else too: the toast leaves on its own and not everyone can reach it in time.
   */
  action?: { label: string; onClick: () => void };
};

type ToastData = ToastOptions & {
  id: number;
  kind: ToastKind;
  title: string;
  /** Set while it animates away: drifting back to its edge, or carried off by a swipe. */
  leaving?: "drift" | "swipe";
};

/* ---------- The store: toast() works from anywhere, <Toaster /> shows it ---------- */

let toasts: ToastData[] = []; // newest first
let count = 0;
const listeners = new Set<() => void>();
const set = (next: ToastData[]) => {
  toasts = next;
  listeners.forEach((listener) => listener());
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const none: ToastData[] = [];

const add = (kind: ToastKind, title: string, options: ToastOptions = {}) => {
  const id = ++count;
  set([{ ...options, id, kind, title }, ...toasts]);
  return id;
};
const leave = (id: number, how: "drift" | "swipe") =>
  set(toasts.map((t) => (t.id === id && !t.leaving ? { ...t, leaving: how } : t)));
const remove = (id: number) => set(toasts.filter((t) => t.id !== id));

/**
 * Shows a toast and returns its id. Plain messages stay 5s, with an action 10s;
 * an error stays until it is closed. Needs <Toaster /> once, in the root layout.
 */
export const toast = Object.assign((title: string, options?: ToastOptions) => add("default", title, options), {
  success: (title: string, options?: ToastOptions) => add("success", title, options),
  warning: (title: string, options?: ToastOptions) => add("warning", title, options),
  /** Read out at once, and stays until it is closed. */
  error: (title: string, options?: ToastOptions) => add("error", title, options),
  /** Closes one toast, or every toast when no id is given. */
  dismiss: (id?: number) => set(toasts.map((t) => ((id === undefined || t.id === id) && !t.leaving ? { ...t, leaving: "drift" } : t))),
});

/* ---------- The stack ---------- */

/** Shown at once; the rest wait behind, still timing. */
const visible = 3;
/** In the deck, each toast behind steps up this far and this much smaller. */
const peek = 12;
const shrink = 0.05;
/** Between toasts when the deck opens into a list. */
const gap = 8;
/** A swipe past this far, or a flick, carries a toast away. */
const swipeDistance = 45;
const swipeSpeed = 500;

const icons: Partial<Record<ToastKind, { icon: LucideIcon; tone: string }>> = {
  success: { icon: CircleCheck, tone: "text-fg-positive" },
  warning: { icon: TriangleAlert, tone: "text-fg-warning" },
  error: { icon: CircleAlert, tone: "text-fg-danger" },
};

/** The toast's surface: the popover level, a hairline drawn inside its edge, the overlay shadow. */
const surface = "overflow-hidden rounded-card bg-surface-4 shadow-level-4 outline outline-1 -outline-offset-1 outline-line-subtle";
/** Its row: 12px corners outside, a 6px inset, rounded-control buttons. One line is 44px, the touch size. */
const row = "flex items-start gap-3 py-1.5 pr-1.5 pl-4";

type BodyProps = Pick<ToastData, "kind" | "title" | "description" | "action"> & { onClose: () => void };

/** One rule for the row: the icon and the button pair centre on the toast's height; the text reads from the top. */
function ToastBody({ kind, title, description, action, onClose }: BodyProps) {
  const look = icons[kind];
  return (
    <>
      {look && (
        <span className="flex h-8 items-center self-center">
          <Icon icon={look.icon} className={look.tone} />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col py-1.5">
        <p className="m-0 text-label-md text-fg-default">{title}</p>
        {description && <p className="m-0 text-body-sm text-fg-secondary">{description}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-0.5 self-center">
        {action && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              action.onClick();
              onClose();
            }}
          >
            {action.label}
          </Button>
        )}
        <Button variant="ghost" size="sm" icon={<X />} label="Close" onClick={onClose} />
      </div>
    </>
  );
}

/** One toast, held still and outside the stack. Only for docs and tests; product UI calls toast(). */
export function ToastPreview({ kind = "default", title, description, action }: Partial<Pick<ToastData, "kind">> & Pick<ToastData, "title" | "description" | "action">) {
  return (
    <div className={surface}>
      <div className={row}>
        <ToastBody kind={kind} title={title} description={description} action={action} onClose={() => {}} />
      </div>
    </div>
  );
}

type Slot = { y: number; scale: number; height: number | undefined; shown: boolean; content: boolean };

/**
 * Where toasts appear. Put it once in the root layout, inside <MotionRoot>. It sits
 * in the browser's top layer at the bottom right (full width on phones), a polite live
 * region that reads each new toast out. The newest is in front with up to two peeking
 * behind; pointing at the stack or focusing it opens it into a list and pauses every
 * timer. F8 moves focus to the newest toast. While a sheet is open, the stack moves
 * inside it, so its buttons still work, and out of its way: to the bottom left beside a
 * right-hand sheet, and to the top of the screen above a bottom sheet.
 */
export function Toaster({ label = "Notifications" }: { label?: string }) {
  const all = React.useSyncExternalStore(subscribe, () => toasts, () => none);
  const region = React.useRef<HTMLElement>(null);
  const list = React.useRef<HTMLOListElement>(null);
  const returnTo = React.useRef<HTMLElement | null>(null);
  const [heights, setHeights] = React.useState<Record<number, number>>({});
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const modal = useTopModal();
  /** Above a bottom sheet the stack sits at the top and grows downwards. */
  const atTop = modal?.edge === "bottom";

  // Shown from the start, so the live region exists before the first message arrives; shown
  // again when it moves into or out of an open sheet.
  React.useEffect(() => {
    const el = region.current;
    if (el && !el.matches(":popover-open")) el.showPopover();
    return () => {
      if (el?.matches(":popover-open")) el.hidePopover();
    };
  }, [modal]);

  React.useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "F8") return;
      const newest = [...(list.current?.querySelectorAll<HTMLElement>("[data-toast]:not([data-leaving])") ?? [])].pop();
      if (!newest) return;
      event.preventDefault();
      if (!list.current?.contains(document.activeElement)) returnTo.current = document.activeElement as HTMLElement | null;
      newest.focus();
    };
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const measured = React.useCallback((id: number, height: number) => {
    setHeights((h) => (h[id] === height ? h : { ...h, [id]: height }));
  }, []);

  /** When a focused toast closes, focus moves to the next one, or back to where it was before F8. */
  const refocus = React.useCallback((id: number) => {
    const next = [...(list.current?.querySelectorAll<HTMLElement>("[data-toast]:not([data-leaving])") ?? [])].filter((el) => el.dataset.id !== String(id)).pop();
    (next ?? returnTo.current)?.focus();
  }, []);

  const open = hover || focus;
  const live = all.filter((t) => !t.leaving);
  const front = live[0] ? heights[live[0].id] : undefined;
  const slots = new Map<number, Slot>();
  let above = 0;
  live.forEach((t, i) => {
    const height = heights[t.id];
    slots.set(t.id, {
      y: (open ? above : i * peek) * (atTop ? 1 : -1),
      scale: open ? 1 : 1 - i * shrink,
      height: open || i === 0 ? height : front,
      shown: i < visible,
      content: open || i === 0,
    });
    above += (height ?? 0) + gap;
  });
  // The list's own box covers the open stack, gaps included, so crossing a gap doesn't close it.
  const covers = open && live.length ? above - gap : (front ?? 0);

  const stack = (
    <section
      ref={region}
      popover="manual"
      aria-label={`${label} (F8)`}
      className={cn(
        "pointer-events-none fixed inset-x-0 m-0 flex h-auto w-auto overflow-visible border-0 bg-transparent px-gutter",
        atTop ? "top-0 bottom-auto justify-center pt-4 pb-0" : "top-auto bottom-0 pt-0 pb-gutter",
        !atTop && (modal?.edge === "right" ? "justify-start" : "justify-end"),
      )}
    >
      <ol
        ref={list}
        aria-live="polite"
        aria-relevant="additions"
        className="pointer-events-auto relative m-0 w-full max-w-toast list-none p-0"
        style={{ height: covers }}
        onPointerEnter={(event) => event.pointerType !== "touch" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setFocus(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocus(false);
        }}
      >
        {/* Oldest first, so the newest paints on top without a layer number. */}
        {[...all].reverse().map((t) => (
          <ToastItem key={t.id} data={t} slot={slots.get(t.id)} atTop={atTop} paused={open || hidden} onHeight={measured} refocus={refocus} />
        ))}
      </ol>
    </section>
  );
  // While a sheet is open the page behind it is inert, so the stack lives inside the sheet's dialog.
  return modal ? createPortal(stack, modal.element) : stack;
}

type ToastItemProps = {
  data: ToastData;
  /** Where it sits; missing once it is leaving, when it keeps its last place. */
  slot: Slot | undefined;
  /** The stack sits at the top of the screen, so toasts arrive from the top edge. */
  atTop: boolean;
  paused: boolean;
  onHeight: (id: number, height: number) => void;
  refocus: (id: number) => void;
};

function ToastItem({ data, slot, atTop, paused, onHeight, refocus }: ToastItemProps) {
  const { id, kind, title, description, action, leaving } = data;
  const item = React.useRef<HTMLLIElement>(null);
  const content = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionConfig();
  const [arrived, setArrived] = React.useState(false);

  // A leaving toast keeps the last place it had.
  const key = slot ? `${slot.y}|${slot.scale}|${slot.height}|${slot.shown}|${slot.content}` : null;
  const [kept, setKept] = React.useState({ key, slot });
  if (slot && key !== kept.key) setKept({ key, slot });
  const s = slot ?? kept.slot ?? { y: 0, scale: 1, height: undefined, shown: true, content: true };

  // Its natural height, measured from the content, which the deck never squeezes.
  React.useLayoutEffect(() => {
    const el = content.current;
    if (!el) return;
    const report = () => onHeight(id, el.offsetHeight);
    report();
    const observer = new ResizeObserver(report);
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, onHeight]);

  // By what it holds: plain 5s, with an action 10s, an error until closed. Paused while the stack is open or the page is hidden.
  const life = kind === "error" ? Infinity : action ? timing.toastAction : timing.toast;
  const left = React.useRef(life);
  React.useEffect(() => {
    if (paused || leaving || life === Infinity) return;
    const started = performance.now();
    const timer = window.setTimeout(() => leave(id, "drift"), left.current);
    return () => {
      window.clearTimeout(timer);
      left.current -= performance.now() - started;
    };
  }, [paused, leaving, life, id]);

  const close = () => {
    if (item.current?.contains(document.activeElement)) refocus(id);
    leave(id, "drift");
  };

  const notify = motionRole.notify(atTop ? "top" : "bottom");
  const { transition: leaveTransition, y: drift, ...faded } = notify.exit;
  // Under reduced motion the size jumps with the moves, so it is set rather than animated.
  const sized = s.height !== undefined && !reduce ? { height: s.height } : {};
  const target = leaving
    ? { ...faded, ...(leaving === "swipe" ? { x: "100%" } : { y: s.y + Number(drift) }), transition: leaveTransition }
    : { opacity: s.shown ? 1 : 0, y: s.y, scale: s.scale, ...sized, transition: arrived ? { default: motionRole.layout, opacity: motionRole.fade } : notify.animate.transition };
  return (
    <motion.li
      ref={item}
      data-toast=""
      data-id={id}
      data-leaving={leaving}
      role={kind === "error" ? "alert" : undefined}
      tabIndex={0}
      inert={!s.shown || Boolean(leaving)}
      initial={notify.initial}
      animate={target}
      onAnimationComplete={() => (leaving ? remove(id) : setArrived(true))}
      drag={leaving ? false : "x"}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={{ left: 0.2, right: 1 }}
      dragSnapToOrigin
      onDragEnd={(_, info) => {
        if (info.offset.x > swipeDistance || info.velocity.x > swipeSpeed) leave(id, "swipe");
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.stopPropagation();
        close();
      }}
      style={reduce && s.height !== undefined ? { height: s.height } : undefined}
      className={cn("absolute inset-x-0 focus-ring", atTop ? "top-0 origin-bottom" : "bottom-0 origin-top", surface)}
    >
      <motion.div
        ref={content}
        initial={false}
        animate={{ opacity: s.content ? 1 : 0 }}
        transition={motionRole.fade}
        className={row}
      >
        <ToastBody kind={kind} title={title} description={description} action={action} onClose={close} />
      </motion.div>
    </motion.li>
  );
}
