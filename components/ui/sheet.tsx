// morph-ds sheet 62eb4eab. Its guide is sheet.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { animate, useReducedMotionConfig } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole, type Side } from "@/lib/motion";
import { openModal } from "@/lib/overlays";
import { Button } from "@/components/ui/button";

/*
 * Base UI's Dialog does the behaviour: focus kept inside the sheet and returned after, the
 * page behind hidden from screen readers, and Esc or a press on the scrim to close. This
 * file is the system's part: its API, its look, the phone's bottom sheet and its drag, and
 * its motion, which Motion plays on the sheet and scrim roles while Base UI waits for it
 * to finish.
 */

/* ---------- The sheet as a whole ---------- */

type RootValue = { open: boolean; actions: React.RefObject<Dialog.Root.Actions | null> };
const Root = React.createContext<RootValue | null>(null);

/** Whether this sheet shows as a bottom sheet with a handle that can be dragged. */
const Phone = React.createContext(false);
/**
 * Set by SheetPreview: the parts draw themselves still, as plain elements with the same
 * look, and without Base UI, which only draws a sheet in a live page.
 */
const Still = React.createContext(false);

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
 * Parts follow shadcn's names. It's modal: the page behind is dimmed, blocked, hidden
 * from screen readers and stops scrolling; Esc, the close button or a press on the dimmed
 * page closes it, and focus returns to what opened it. On phones it's a bottom sheet that
 * can be dragged down to close.
 */
export function Sheet({ children, open: controlled, defaultOpen = false, onOpenChange }: SheetProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = controlled ?? uncontrolled;
  const actions = React.useRef<Dialog.Root.Actions | null>(null);
  const value = React.useMemo(() => ({ open, actions }), [open]);
  return (
    <Dialog.Root
      open={open}
      // Focus is trapped and the page hidden as usual; the scroll lock is the sheet's own (see SheetContent).
      modal="trap-focus"
      actionsRef={actions}
      onOpenChange={(next, details) => {
        // Closing waits for the slide out: Base UI keeps the sheet until SheetContent calls unmount.
        if (!next) details.preventUnmountOnClose();
        setUncontrolled(next);
        onOpenChange?.(next);
      }}
    >
      <Root.Provider value={value}>{children}</Root.Provider>
    </Dialog.Root>
  );
}

/** Wraps the one Button that opens the sheet. */
export function SheetTrigger({ children }: { children: React.ReactElement }) {
  return <Dialog.Trigger render={children} />;
}

/** Wraps a Button that closes the sheet, such as Cancel. */
export function SheetClose({ children }: { children: React.ReactElement }) {
  return React.useContext(Still) ? children : <Dialog.Close render={children} />;
}

/* ---------- The content: the scrim and the panel ---------- */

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
const useNarrow = () =>
  React.useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(narrow).matches,
    () => false,
  );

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
 * The panel's look: bg-surface-1, a hairline and shadow-level-3, flush against its edge. The
 * hairline is drawn over everything inside, so the sticky header and footer can't cover it.
 */
const panelClass = (edge: Side, size: keyof typeof widths, phone: boolean, className?: string) =>
  cn(
    "flex flex-col bg-surface-1 shadow-level-3 after:pointer-events-none after:absolute after:inset-0 after:border after:border-line-subtle",
    edges[edge],
    phone ? "rounded-t-overlay pb-safe after:rounded-t-overlay" : (edge === "left" || edge === "right") && widths[size],
    className,
  );

/** What every panel holds: the phone's handle, the scrolling body, and the close button. */
function PanelInside({ phone, showClose, close, children }: { phone: boolean; showClose: boolean; close: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      {phone && <div data-sheet-drag="" aria-hidden className="mx-auto mt-2 w-9 shrink-0 touch-none rounded-full border-2 border-line-strong" />}
      <Phone.Provider value={phone}>
        <div data-sheet-body="" className="flex min-h-0 flex-1 flex-col gap-group overflow-y-auto overscroll-contain px-6 pb-6">
          {children}
        </div>
      </Phone.Provider>
      {showClose && <div className={cn("absolute right-4", phone ? "top-5" : "top-4")}>{close}</div>}
    </>
  );
}

const closeButton = <Button variant="ghost" size="sm" icon={<X />} label="Close" />;

/**
 * The sheet itself. It slides in from its edge on the sheet role while the scrim fades in,
 * and back out when it closes. With reduced motion it fades where it rests. Focus goes to
 * an element marked data-autofocus, else the first thing to act on, else the sheet.
 */
export function SheetContent({ children, side = "right", size = "md", showClose = true, className }: SheetContentProps) {
  const { open, actions } = use("SheetContent");
  const phone = useNarrow();
  const edge: Side = phone ? "bottom" : side;
  // Base UI mounts the scrim and panel a moment after this renders (its portal comes
  // first), so the motion follows the elements themselves.
  const [portal, setPortal] = React.useState<HTMLDivElement | null>(null);
  const [panel, setPanel] = React.useState<HTMLDivElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const [scrim, setScrim] = React.useState<HTMLDivElement | null>(null);
  const reduce = useReducedMotionConfig();
  const run = React.useRef(0);
  const drag = React.useRef({ active: false, y: 0, at: 0, dy: 0 });

  // The page stops scrolling while the sheet is on screen, its exit included. Base UI's own lock
  // keeps the scrollbar's space, which on Windows leaves a strip at the edge that neither the
  // panel nor the scrim can cover; hiding the page's overflow removes the scrollbar instead.
  React.useLayoutEffect(() => {
    if (!panel) return;
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = before;
    };
  }, [panel]);

  // While it's open, what must stay usable on top of it (the toast stack, a menu) renders
  // inside its layer, which Base UI counts as part of the sheet.
  React.useEffect(() => {
    if (open && portal) return openModal({ element: portal, edge });
  }, [open, portal, edge]);

  React.useLayoutEffect(() => {
    if (!panel || !scrim) return;
    const current = ++run.current;
    const role = motionRole.sheet(edge);
    if (open) {
      const { transition: enter, ...to } = role.animate;
      if (reduce) {
        // Reduced motion: it fades in where it will rest.
        animate(panel, { x: 0, y: 0 }, enter).complete();
        animate(panel, { opacity: [0, 1] }, enter);
      } else {
        const from = role.initial as Record<string, unknown>;
        animate(panel, Object.fromEntries(Object.entries(to).map(([key, value]) => [key, [from[key] ?? value, value]])), enter);
      }
      const { transition: dim, ...dimmed } = motionRole.scrim.animate;
      animate(scrim, { opacity: [0, Number(dimmed.opacity)] }, dim);
      return;
    }
    const { transition: leave, ...gone } = role.exit;
    const { transition: undim, ...clear } = motionRole.scrim.exit;
    animate(scrim, clear, undim);
    animate(panel, reduce ? { opacity: 0 } : gone, leave).then(() => {
      if (current === run.current) actions.current?.unmount();
    });
  }, [open, edge, reduce, panel, scrim, actions]);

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
    animate(event.currentTarget, { y: drag.current.dy }, motionRole.layout).complete();
  };
  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const { active, dy, at } = drag.current;
    if (!active) return;
    drag.current.active = false;
    const flick = dy / Math.max(1, performance.now() - at) > 0.5;
    if (dy > event.currentTarget.offsetHeight / 4 || (flick && dy > 12)) actions.current?.close();
    else animate(event.currentTarget, { y: 0 }, motionRole.layout);
  };

  return (
    <Dialog.Portal ref={setPortal}>
      <Dialog.Backdrop
        ref={(el: HTMLDivElement | null) => {
          setScrim(el);
          if (el && !el.style.opacity) el.style.opacity = "0";
        }}
        // Against the body, not the screen (Base UI's setup), so from iOS 26 it also dims the page under
        // Safari's toolbars; at least a screen tall, for a page shorter than the screen.
        className="absolute inset-0 z-overlay min-h-dvh bg-scrim"
      />
      <Dialog.Popup
        ref={(el: HTMLDivElement | null) => {
          panelRef.current = el;
          setPanel(el);
          // Hidden from the moment it exists: it would otherwise paint once where it rests before sliding in.
          if (el && !el.style.opacity) el.style.opacity = "0";
        }}
        // An element marked data-autofocus wins; otherwise Base UI's choice: the first thing to
        // act on, or the sheet itself when it was opened by touch, so no keyboard springs up.
        initialFocus={() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus], [autofocus]") ?? true}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={cn("fixed z-overlay text-fg-default outline-none", panelClass(edge, size, phone, className))}
      >
        <PanelInside phone={phone} showClose={showClose} close={<Dialog.Close render={closeButton} />}>
          {children}
        </PanelInside>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

/**
 * The sheet held open and still, filling its parent, its parts drawn without Base UI. Only for
 * docs and tests; product UI uses Sheet. phone draws a phone's sheet: from the bottom, its top
 * corners rounded, with its handle.
 */
export function SheetPreview({ children, side = "right", size = "md", showClose = true, phone = false, className }: SheetContentProps & { phone?: boolean }) {
  return (
    <Still.Provider value>
      <div className="absolute inset-0 overflow-hidden text-fg-default">
        <div className="absolute inset-0 bg-scrim" />
        <div role="dialog" className={cn("absolute", panelClass(phone ? "bottom" : side, size, phone, className))}>
          <PanelInside phone={phone} showClose={showClose} close={closeButton}>
            {children}
          </PanelInside>
        </div>
      </div>
    </Still.Provider>
  );
}

/* ---------- Header, title, description, footer ---------- */

/** The top of the sheet: its title and description. It stays in place as the body scrolls; on phones it's also a handle to drag. */
export function SheetHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  const phone = React.useContext(Phone);
  return (
    <div
      data-sheet-drag=""
      className={cn("sticky top-0 -mx-6 flex shrink-0 flex-col gap-1 bg-surface-1 px-6 pr-16 pb-4", phone ? "touch-none pt-3" : "pt-6", className)}
    >
      {children}
    </div>
  );
}

/** Names the sheet for screen readers. */
export function SheetTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  const classes = cn("text-heading-md text-fg-default", className);
  return React.useContext(Still) ? <h2 className={classes}>{children}</h2> : <Dialog.Title className={classes}>{children}</Dialog.Title>;
}

/** One line under the title, read out after it. */
export function SheetDescription({ children, className }: { children: React.ReactNode; className?: string }) {
  const classes = cn("text-body-sm text-fg-secondary", className);
  return React.useContext(Still) ? <p className={classes}>{children}</p> : <Dialog.Description className={classes}>{children}</Dialog.Description>;
}

/** The actions, at the end, above a hairline. It stays in place as the body scrolls. */
export function SheetFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    // It sticks within the body's bottom padding, so it's offset by that padding to meet the sheet's edge.
    <div
      className={cn("sticky -bottom-6 -mx-6 -mb-6 mt-auto flex shrink-0 justify-end gap-related border-t border-line-subtle bg-surface-1 px-6 py-4", className)}
    >
      {children}
    </div>
  );
}
