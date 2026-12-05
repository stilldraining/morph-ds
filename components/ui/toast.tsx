// morph-ds toast c5733b90. Its guide is toast.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { Toast as Base } from "@base-ui/react/toast";
import { CircleAlert, CircleCheck, TriangleAlert, X, type LucideIcon } from "lucide-react";
import { motion, useReducedMotionConfig } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole, timing } from "@/lib/motion";
import { useTopModal } from "@/lib/overlays";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

/*
 * Base UI's Toast does the behaviour: the list behind toast(), each toast's timer, pausing
 * them all while the stack is pointed at, focused or the page is hidden, how many show at
 * once, announcing them to screen readers (errors at once), and F6 into the stack. This
 * file is the system's part: toast() in Sonner's shape, the look, F8 (as documented), and the
 * motion: the deck, opening into a list, the drift away and the swipe, all on Motion roles.
 */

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

type ToastData = { kind: ToastKind; action?: ToastOptions["action"] };

/* ---------- toast() works from anywhere; <Toaster /> shows them ---------- */

const manager = Base.createToastManager();

/** Toasts carried off by a swipe, so they leave sideways rather than drifting. */
const swiped = new Set<string>();
/**
 * Toasts already on screen. While a sheet is open the stack renders inside its layer, and back on the
 * page once it closes, which builds each toast afresh: one already here stays put rather than
 * arriving again.
 */
const arrived = new Set<string>();

const add = (kind: ToastKind, title: string, { description, action }: ToastOptions = {}) => {
  const id: string = manager.add<ToastData>({
    title,
    description,
    type: kind === "default" ? undefined : kind,
    // By what it holds: plain 5s, with an action 10s, an error until closed (0 never ends).
    timeout: kind === "error" ? 0 : action ? timing.toastAction : timing.toast,
    // Errors are read out at once; the rest wait for a pause.
    priority: kind === "error" ? "high" : "low",
    data: { kind, action },
    onRemove: () => {
      swiped.delete(id);
      arrived.delete(id);
    },
  });
  return id;
};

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
  dismiss: (id?: string) => manager.close(id),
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

type BodyProps = { kind: ToastKind; title: React.ReactNode; description?: React.ReactNode; action?: ToastOptions["action"]; still?: boolean };

/**
 * One rule for the row: the icon and the button pair centre on the toast's height; the text
 * reads from the top. Live, the title and description name the toast for screen readers and
 * the buttons are Base UI's; still (for ToastPreview) they're plain.
 */
function ToastBody({ kind, title, description, action, still = false }: BodyProps) {
  const look = icons[kind];
  const titleClass = "m-0 text-label-md text-fg-default";
  const descriptionClass = "m-0 text-body-sm text-fg-secondary";
  const actionButton = action && (
    <Button variant="ghost" size="sm" onClick={action.onClick}>
      {action.label}
    </Button>
  );
  const closeButton = <Button variant="ghost" size="sm" icon={<X />} label="Close" />;
  return (
    <>
      {look && (
        <span className="flex h-8 items-center self-center">
          <Icon icon={look.icon} className={look.tone} />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col py-1.5">
        {still ? <p className={titleClass}>{title}</p> : <Base.Title render={<p />} className={titleClass}>{title}</Base.Title>}
        {description && (still ? <p className={descriptionClass}>{description}</p> : <Base.Description render={<p />} className={descriptionClass}>{description}</Base.Description>)}
      </div>
      <div className="flex shrink-0 items-center gap-0.5 self-center">
        {/* The action closes the toast too: it's done what it was there for. */}
        {actionButton && (still ? actionButton : <Base.Close render={actionButton} />)}
        {still ? closeButton : <Base.Close render={closeButton} />}
      </div>
    </>
  );
}

/** One toast, held still and outside the stack. Only for docs and tests; product UI calls toast(). */
export function ToastPreview({ kind = "default", title, description, action }: { kind?: ToastKind; title: string } & ToastOptions) {
  return (
    <div className={surface}>
      <div className={row}>
        <ToastBody kind={kind} title={title} description={description} action={action} still />
      </div>
    </div>
  );
}

/**
 * Where toasts appear. Put it once in the root layout, inside <MotionRoot>. It sits at
 * the bottom right (full width on phones), a polite live region that reads each new toast
 * out. The newest is in front with up to two peeking behind; pointing at the stack or
 * focusing it opens it into a list and pauses every timer. F8 (or F6) moves focus to the
 * newest toast. While a sheet is open, the stack renders inside it, so its buttons still
 * work, and moves out of its way: to the bottom left beside a right-hand sheet, and to the
 * top of the screen above a bottom sheet.
 */
export function Toaster({ label = "Notifications" }: { label?: string }) {
  return (
    <Base.Provider toastManager={manager} limit={visible}>
      <Stack label={label} />
    </Base.Provider>
  );
}

type Slot = { y: number; scale: number; height: number | undefined; shown: boolean; content: boolean };

function Stack({ label }: { label: string }) {
  const { toasts } = Base.useToastManager();
  const viewport = React.useRef<HTMLDivElement>(null);
  const [heights, setHeights] = React.useState<Record<string, number>>({});
  const modal = useTopModal();
  // The edge it keeps clear of: an open sheet's. When the sheet goes, its toasts stay where they were
  // seen until the stack is empty (the owner's call, 2026-12-05), rather than jumping back to the corner.
  const [clearOf, setClearOf] = React.useState(modal?.edge ?? null);
  if (modal && clearOf !== modal.edge) setClearOf(modal.edge);
  if (!modal && clearOf && toasts.length === 0) setClearOf(null);
  /** Above a bottom sheet the stack sits at the top and grows downwards. */
  const atTop = clearOf === "bottom";

  // F8, as the system documents (Base UI's own key is F6): focus moves to the newest toast,
  // remembering where it was.
  const returnTo = React.useRef<HTMLElement | null>(null);
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "F8") return;
      const newest = [...(viewport.current?.querySelectorAll<HTMLElement>("[data-toast]:not([data-ending-style])") ?? [])].pop();
      if (!newest) return;
      event.preventDefault();
      if (!viewport.current?.contains(document.activeElement)) returnTo.current = document.activeElement as HTMLElement | null;
      newest.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const measured = React.useCallback((id: string, height: number) => {
    setHeights((h) => (h[id] === height ? h : { ...h, [id]: height }));
  }, []);

  /** When a focused toast closes, focus moves to the next one, or back to where it was before F8. */
  const refocus = React.useCallback((id: string) => {
    const next = [...(viewport.current?.querySelectorAll<HTMLElement>("[data-toast]:not([data-ending-style])") ?? [])].filter((el) => el.dataset.id !== id).pop();
    (next ?? returnTo.current)?.focus();
  }, []);

  const live = toasts.filter((t) => t.transitionStatus !== "ending");
  const front = live[0] ? heights[live[0].id] : undefined;
  const slotsFor = (open: boolean) => {
    const slots = new Map<string, Slot>();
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
    // The stack's own box covers the open list, gaps included, so crossing a gap doesn't close it.
    return { slots, covers: open && live.length ? above - gap : (front ?? 0) };
  };

  return (
    // While a sheet is open the page behind it is blocked, so the stack renders inside the sheet's layer.
    <Base.Portal container={modal?.element}>
      <div
        // While a sheet locks the page's scroll, the scrollbar's space stays the stack's, so it doesn't shift as the lock lets go.
        style={{ marginRight: "var(--scroll-lock-gap, 0px)" }}
        className={cn(
          "pointer-events-none fixed inset-x-0 z-toast flex px-gutter",
          atTop ? "top-0 justify-center pt-4" : "bottom-0 pb-gutter",
          !atTop && (clearOf === "right" ? "justify-start" : "justify-end"),
        )}
      >
        <Base.Viewport
          ref={viewport}
          aria-label={`${label} (F8)`}
          render={(props, state) => {
            const { slots, covers } = slotsFor(state.expanded);
            return (
              <div {...props} style={{ ...props.style, height: covers }} className="pointer-events-auto relative w-full max-w-toast">
                {/* Oldest first, so the newest paints on top without a layer number. */}
                {[...toasts].reverse().map((t) => (
                  <ToastItem key={t.id} toast={t} slot={slots.get(t.id)} atTop={atTop} onHeight={measured} refocus={refocus} />
                ))}
              </div>
            );
          }}
        />
      </div>
    </Base.Portal>
  );
}

type ToastItemProps = {
  toast: Base.Root.ToastObject<ToastData>;
  /** Where it sits; missing once it is leaving, when it keeps its last place. */
  slot: Slot | undefined;
  /** The stack sits at the top of the screen, so toasts arrive from the top edge. */
  atTop: boolean;
  onHeight: (id: string, height: number) => void;
  refocus: (id: string) => void;
};

function ToastItem({ toast: t, slot, atTop, onHeight, refocus }: ToastItemProps) {
  const { id, title, description, data, transitionStatus } = t;
  const kind = data?.kind ?? "default";
  const leaving = transitionStatus === "ending" ? (swiped.has(id) ? "swipe" : "drift") : undefined;
  const content = React.useRef<HTMLDivElement>(null);
  const item = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionConfig();

  // However it closes (Esc, its close button, its action, a swipe), focus inside it moves on rather than falling to the page.
  React.useLayoutEffect(() => {
    if (leaving && item.current?.contains(document.activeElement)) refocus(id);
  }, [leaving, id, refocus]);

  // A leaving toast keeps the last place it had.
  const key = slot ? `${slot.y}|${slot.scale}|${slot.height}|${slot.shown}|${slot.content}` : null;
  const [kept, setKept] = React.useState({ key, slot });
  if (slot && key !== kept.key) setKept({ key, slot });
  const s = slot ?? kept.slot ?? { y: 0, scale: 1, height: undefined, shown: true, content: true };
  // Its first place is where it arrives, on the notify role; any later move (a newer toast arriving,
  // the stack fanning out) is the layout role. Moved mid-entrance, it turns toward the new place.
  // Once moved it stays moved: a stack that fans out and folds back lands it on its first place again.
  const [first] = React.useState(key);
  const [movedOnce, setMovedOnce] = React.useState(false);
  if (!movedOnce && key !== first) setMovedOnce(true);
  const moved = movedOnce || key !== first;
  const [again] = React.useState(() => arrived.has(id));
  React.useEffect(() => void arrived.add(id), [id]);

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

  const notify = motionRole.notify(atTop ? "top" : "bottom");
  const { transition: leaveTransition, y: drift, ...faded } = notify.exit;
  // Under reduced motion the size jumps with the moves, so it is set rather than animated.
  const sized = s.height !== undefined && !reduce ? { height: s.height } : {};
  const target = leaving
    ? { ...faded, ...(leaving === "swipe" ? { x: "100%" } : { y: s.y + Number(drift) }), transition: leaveTransition }
    : { opacity: s.shown ? 1 : 0, y: s.y, scale: s.scale, ...sized, transition: moved ? { default: motionRole.layout, opacity: motionRole.fade } : notify.animate.transition };

  return (
    <Base.Root
      toast={t}
      // The swipe is Motion's drag below, so Base UI's own is off.
      swipeDirection={[]}
      ref={item}
      data-toast=""
      data-id={id}
      tabIndex={0}
      inert={!s.shown || Boolean(leaving)}
      style={reduce && s.height !== undefined ? { height: s.height } : undefined}
      className={cn("absolute inset-x-0 focus-ring", atTop ? "top-0 origin-bottom" : "bottom-0 origin-top", surface)}
      render={
        <motion.div
          initial={again ? false : notify.initial}
          animate={target}
          drag={leaving ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={{ left: 0.2, right: 1 }}
          dragSnapToOrigin
          onDragEnd={(_, info) => {
            if (info.offset.x > swipeDistance || info.velocity.x > swipeSpeed) {
              swiped.add(id);
              manager.close(id);
            }
          }}
          onKeyDown={(event: React.KeyboardEvent) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            manager.close(id);
          }}
        />
      }
    >
      <motion.div ref={content} initial={false} animate={{ opacity: s.content ? 1 : 0 }} transition={motionRole.fade} className={row}>
        <ToastBody kind={kind} title={title} description={description} action={data?.action} />
      </motion.div>
    </Base.Root>
  );
}
