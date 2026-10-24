"use client";

import * as React from "react";
import { X } from "lucide-react";
import { useAnimate, useReducedMotionConfig } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole, type Side } from "@/lib/motion";
import { openModal } from "@/lib/overlays";
import { Button } from "@/components/ui/button";

/* ---------- The sheet as a whole ---------- */

type RootValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  contentId: string;
  titleId: string;
  descriptionId: string;
  described: boolean;
  setDescribed: (described: boolean) => void;
};
const Root = React.createContext<RootValue | null>(null);

/** Whether this sheet shows as a bottom sheet with a handle that can be dragged. */
const Phone = React.createContext(false);

const use = (part: string) => {
  const value = React.useContext(Root);
  if (!value) throw new Error(`${part} must be inside a <Sheet>`);
  return value;
};

export type SheetProps = {
  children: React.ReactNode;
  /** Controlled open state. Leave out to let the sheet manage itself. */
  open?: boolean;
  /** Open when it first appears, while the sheet manages itself. */
  defaultOpen?: boolean;
  /** Called with the new state when the sheet opens or closes. */
  onOpenChange?: (open: boolean) => void;
};

/**
 * A panel that slides in from the edge of the screen for a task that needs room.
 * Parts follow shadcn's names. It's a modal <dialog>: the page behind is dimmed, made
 * inert and stops scrolling; Esc, the close button or a click on the dimmed page
 * closes it, and focus returns to what opened it. On phones it's a bottom sheet that
 * can be dragged down to close.
 */
export function Sheet({ children, open: controlled, defaultOpen = false, onOpenChange }: SheetProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const [described, setDescribed] = React.useState(false);
  const open = controlled ?? uncontrolled;
  const contentId = React.useId();
  const titleId = React.useId();
  const descriptionId = React.useId();
  const value = React.useMemo<RootValue>(
    () => ({
      open,
      setOpen: (next) => {
        setUncontrolled(next);
        onOpenChange?.(next);
      },
      contentId,
      titleId,
      descriptionId,
      described,
      setDescribed,
    }),
    [open, onOpenChange, contentId, titleId, descriptionId, described],
  );
  return <Root.Provider value={value}>{children}</Root.Provider>;
}

type ClickChild = { onClick?: React.MouseEventHandler<HTMLElement> };

/** Wraps the one Button that opens the sheet. */
export function SheetTrigger({ children }: { children: React.ReactElement<ClickChild> }) {
  const root = use("SheetTrigger");
  const child = children.props;
  return React.cloneElement(children, {
    "aria-haspopup": "dialog",
    "aria-expanded": root.open,
    "aria-controls": root.contentId,
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      child.onClick?.(event);
      if (!event.defaultPrevented) root.setOpen(true);
    },
  } as Partial<ClickChild> & Record<string, unknown>);
}

/** Wraps a Button that closes the sheet, such as Cancel. */
export function SheetClose({ children }: { children: React.ReactElement<ClickChild> }) {
  const root = use("SheetClose");
  const child = children.props;
  return React.cloneElement(children, {
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      child.onClick?.(event);
      if (!event.defaultPrevented) root.setOpen(false);
    },
  });
}

/* ---------- The content: a dialog holding the scrim and the panel ---------- */

/*
 * Phones get a bottom sheet. The screen decides, not a container, because a sheet
 * covers the screen whatever it was opened from.
 */
const narrow = "(width < 40rem)";
const subscribeNarrow = (onChange: () => void) => {
  const query = window.matchMedia(narrow);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const useNarrow = () => React.useSyncExternalStore(subscribeNarrow, () => window.matchMedia(narrow).matches, () => false);

/** Opens the dialog in the top layer and stops the page behind from scrolling. */
function show(dialog: HTMLDialogElement) {
  if (!dialog.open) dialog.showModal();
  document.documentElement.style.overflow = "hidden";
}

/*
 * Focus goes to the first field or control, as the dialog pattern asks. The browser
 * would pick the first focusable thing, which can be the scrolling body itself; an
 * element marked data-autofocus wins: React's autoFocus fires when the content mounts, while
 * the sheet is still closed, and leaves no attribute behind. With nothing to act on, the sheet takes focus.
 */
const focusable = "input:not([type=hidden]), select, textarea, button, a[href], [tabindex]:not([tabindex='-1'])";
function focusFirst(dialog: HTMLDialogElement) {
  const chosen = dialog.querySelector<HTMLElement>("[data-autofocus], [autofocus]");
  const body = dialog.querySelector<HTMLElement>("[data-sheet-body]");
  const first = body?.querySelector<HTMLElement>(focusable);
  (chosen ?? first ?? dialog).focus({ preventScroll: true });
}

/** Closes it (the browser returns focus to what opened it) and lets the page scroll again. */
function hide(dialog: HTMLDialogElement) {
  if (dialog.open) dialog.close();
  document.documentElement.style.overflow = "";
}

const widths = { sm: "w-inspector", md: "w-form", lg: "w-reading" } as const;
/** Flush against its edge. Top and bottom sheets leave the header's height of page showing. */
const edges: Record<Side, string> = {
  right: "inset-y-0 right-0 max-w-full",
  left: "inset-y-0 left-0 max-w-full",
  top: "inset-x-0 top-0 max-h-sheet",
  bottom: "inset-x-0 bottom-0 max-h-sheet",
};

export type SheetContentProps = {
  children: React.ReactNode;
  /** The edge it comes from on wider screens. On phones it's always a bottom sheet. */
  side?: Side;
  /** The width of a left or right sheet: sm 320 (w-inspector), md 480 (w-form), lg 640 (w-reading). */
  size?: keyof typeof widths;
  /** The close button at the top corner. Leave it on unless the footer closes the sheet. */
  showClose?: boolean;
  className?: string;
};

/**
 * The sheet itself: bg-surface-3, a hairline and shadow-level-3, flush against its
 * edge. It slides in from that edge on the sheet role while the scrim fades in, and
 * back out when it closes. With reduced motion it fades where it rests.
 */
export function SheetContent({ children, side = "right", size = "md", showClose = true, className }: SheetContentProps) {
  const root = use("SheetContent");
  const { open, setOpen } = root;
  const phone = useNarrow();
  const edge: Side = phone ? "bottom" : side;
  const dialog = React.useRef<HTMLDialogElement>(null);
  const [panel, animatePanel] = useAnimate<HTMLDivElement>();
  const [scrim, animateScrim] = useAnimate<HTMLDivElement>();
  const reduce = useReducedMotionConfig();
  const run = React.useRef(0);
  const drag = React.useRef({ active: false, y: 0, at: 0, dy: 0 });

  React.useLayoutEffect(() => {
    const d = dialog.current;
    const p = panel.current;
    const s = scrim.current;
    if (!d || !p || !s) return;
    const current = ++run.current;
    const role = motionRole.sheet(edge);
    if (open) {
      show(d);
      focusFirst(d);
      const release = openModal({ element: d, edge });
      const { transition: enter, ...to } = role.animate;
      if (reduce) {
        // Reduced motion: it fades in where it will rest.
        animatePanel(p, { x: 0, y: 0 }, enter).complete();
        animatePanel(p, { opacity: [0, 1] }, enter);
      } else {
        const from = role.initial as Record<string, unknown>;
        animatePanel(p, Object.fromEntries(Object.entries(to).map(([key, value]) => [key, [from[key] ?? value, value]])), enter);
      }
      const { transition: dim, ...dimmed } = motionRole.scrim.animate;
      animateScrim(s, { opacity: [0, Number(dimmed.opacity)] }, dim);
      return release;
    }
    if (!d.open) return;
    const { transition: leave, ...gone } = role.exit;
    const { transition: undim, ...clear } = motionRole.scrim.exit;
    animateScrim(s, clear, undim);
    animatePanel(p, reduce ? { opacity: 0 } : gone, leave).then(() => {
      if (current !== run.current) return;
      hide(d);
      animatePanel(p, { x: 0, y: 0 }, leave).complete();
    });
  }, [open, edge, reduce, animatePanel, animateScrim, panel, scrim]);

  // A sheet removed while open still lets the page scroll again.
  React.useEffect(() => {
    const d = dialog.current;
    return () => {
      if (d) hide(d);
    };
  }, []);

  /* Dragging a bottom sheet down: it follows the finger; past a quarter of its height, or flicked, it closes. */
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (!phone || !target.closest("[data-sheet-drag]") || target.closest("button, a, input, select, textarea")) return;
    drag.current = { active: true, y: event.clientY, at: performance.now(), dy: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const raw = event.clientY - drag.current.y;
    drag.current.dy = raw > 0 ? raw : raw * 0.15; // resists being pulled up
    animatePanel(event.currentTarget, { y: drag.current.dy }, motionRole.layout).complete();
  };
  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const { active, dy, at } = drag.current;
    if (!active) return;
    drag.current.active = false;
    const flick = dy / Math.max(1, performance.now() - at) > 0.5;
    if (dy > event.currentTarget.offsetHeight / 4 || (flick && dy > 12)) setOpen(false);
    else animatePanel(event.currentTarget, { y: 0 }, motionRole.layout);
  };

  return (
    <dialog
      ref={dialog}
      id={root.contentId}
      tabIndex={-1}
      aria-labelledby={root.titleId}
      aria-describedby={root.described ? root.descriptionId : undefined}
      onCancel={(event) => {
        // Esc: the browser asks first, so the sheet can slide out instead of vanishing.
        event.preventDefault();
        setOpen(false);
      }}
      onClick={(event) => {
        if (event.target === scrim.current) setOpen(false);
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-fg-default backdrop:bg-transparent"
    >
      <div ref={scrim} className="absolute inset-0 bg-scrim" />
      <div
        ref={panel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={cn(
          "absolute flex flex-col bg-surface-3 shadow-level-3 outline outline-1 -outline-offset-1 outline-line-subtle",
          edges[edge],
          phone ? "rounded-t-overlay pb-safe" : (edge === "left" || edge === "right") && widths[size],
          className,
        )}
      >
        {phone && <div data-sheet-drag="" aria-hidden className="mx-auto mt-2 w-9 shrink-0 touch-none rounded-full border-2 border-line-strong" />}
        <Phone.Provider value={phone}>
          <div data-sheet-body="" className="flex min-h-0 flex-1 flex-col gap-group overflow-y-auto overscroll-contain px-6 pb-6">
            {children}
          </div>
        </Phone.Provider>
        {showClose && (
          <div className={cn("absolute right-4", phone ? "top-5" : "top-4")}>
            <Button variant="ghost" size="sm" icon={<X />} label="Close" onClick={() => setOpen(false)} />
          </div>
        )}
      </div>
    </dialog>
  );
}

/* ---------- Header, title, description, footer ---------- */

/** The top of the sheet: its title and description. It stays in place as the body scrolls; on phones it's also a handle to drag. */
export function SheetHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  const phone = React.useContext(Phone);
  return (
    <div
      data-sheet-drag=""
      className={cn("sticky top-0 -mx-6 flex shrink-0 flex-col gap-1 bg-surface-3 px-6 pr-16 pb-4", phone ? "touch-none pt-3" : "pt-6", className)}
    >
      {children}
    </div>
  );
}

/** Names the sheet for screen readers. */
export function SheetTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = use("SheetTitle");
  return (
    <h2 id={root.titleId} className={cn("text-heading-md text-fg-default", className)}>
      {children}
    </h2>
  );
}

/** One line under the title, read out after it. */
export function SheetDescription({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = use("SheetDescription");
  const { setDescribed } = root;
  React.useEffect(() => {
    setDescribed(true);
    return () => setDescribed(false);
  }, [setDescribed]);
  return (
    <p id={root.descriptionId} className={cn("text-body-sm text-fg-secondary", className)}>
      {children}
    </p>
  );
}

/** The actions, at the end, above a hairline. It stays in place as the body scrolls. */
export function SheetFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("sticky bottom-0 -mx-6 -mb-6 mt-auto flex shrink-0 justify-end gap-related border-t border-line-subtle bg-surface-3 px-6 py-4", className)}>
      {children}
    </div>
  );
}
