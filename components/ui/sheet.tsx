// morph-ds sheet a1b7f9b2. Its guide is sheet.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Drawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import { useReducedMotionConfig } from "motion/react";

import { cn } from "@/lib/cn";
import type { Side } from "@/lib/motion";
import { openModal } from "@/lib/overlays";
import { Button } from "@/components/ui/button";

/*
 * Base UI does the behaviour: Dialog on wider screens (focus kept inside the sheet and returned
 * after, the page behind hidden from screen readers, Esc or a press on the scrim to close) and
 * its Drawer on phones, which adds the swipe down to close. Both run the system's motion roles in
 * CSS (app/globals.css), switched by Base UI's own marks, and wait for them before the sheet
 * goes. This file is the system's part: its API, its look and the page's scroll lock.
 */

/* ---------- The sheet as a whole ---------- */

/** Whether this sheet shows as a bottom sheet that can be swiped down. */
const Phone = React.createContext(false);
/**
 * Set by SheetPreview: the parts draw themselves still, as plain elements with the same
 * look, and without Base UI, which only draws a sheet in a live page.
 */
const Still = React.createContext(false);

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
 * can be swiped down to close.
 */
export function Sheet({ children, open: controlled, defaultOpen = false, onOpenChange }: SheetProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = controlled ?? uncontrolled;
  // Phone or not is decided as it opens and held while it's open: turning a phone sideways mustn't
  // rebuild an open sheet (and lose what was typed in it) by swapping the Drawer for the Dialog.
  const narrow = useNarrow();
  const [phone, setPhone] = React.useState(narrow);
  if (!open && phone !== narrow) setPhone(narrow);
  const setOpen = (next: boolean) => {
    setUncontrolled(next);
    onOpenChange?.(next);
  };
  // The Drawer's trigger, close, title and description are the Dialog's own, so every part works under either.
  const Root = phone ? Drawer.Root : Dialog.Root;
  return (
    <Root
      open={open}
      onOpenChange={setOpen}
      // On wider screens focus is trapped and the page hidden as usual; the scroll lock is the sheet's own (see SheetContent).
      modal={phone ? true : "trap-focus"}
    >
      <Phone.Provider value={phone}>{children}</Phone.Provider>
    </Root>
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
      {/* The handle: a strip above the scrolling body to grab, as a drag that starts inside what scrolls scrolls it. */}
      {phone && (
        <div data-sheet-drag="" aria-hidden className="flex h-6 shrink-0 items-center justify-center">
          <div className="w-9 rounded-full border-2 border-line-strong" />
        </div>
      )}
      <div data-sheet-body="" className="flex min-h-0 flex-1 flex-col gap-group overflow-y-auto overscroll-contain px-6 pb-6">
        {children}
      </div>
      {showClose && <div className={cn("absolute right-4", phone ? "top-5" : "top-4")}>{close}</div>}
    </>
  );
}

const closeButton = <Button variant="ghost" size="sm" icon={<X />} label="Close" />;

/*
 * The page stops scrolling while a wider screen's sheet is on screen, its exit included, without
 * moving: the scrollbar goes and the body fills the space it leaves, under the scrim (padding on
 * the body, not the page, so the body and the scrim pinned to it still span the whole screen).
 * (Base UI's own lock keeps the scrollbar's space, which on Windows leaves a strip at the edge that
 * neither the panel nor the scrim can cover.) Phones' scrollbars take no space, and the Drawer
 * locks scrolling itself.
 */
// Counted, so two sheets that close out of order don't undo each other's lock.
let locks = 0;
let unlocked = { overflow: "", paddingRight: "" };
function useScrollLock(on: boolean) {
  React.useLayoutEffect(() => {
    if (!on) return;
    const html = document.documentElement;
    const body = document.body;
    if (locks++ === 0) {
      const gap = window.innerWidth - html.clientWidth;
      unlocked = { overflow: html.style.overflow, paddingRight: body.style.paddingRight };
      if (gap > 0) body.style.paddingRight = `calc(${getComputedStyle(body).paddingRight} + ${gap}px)`;
      // Fixed parts (the toast stack, an app's own bar) keep their place by this: the space the scrollbar left.
      html.style.setProperty("--scroll-lock-gap", `${gap}px`);
      html.style.overflow = "hidden";
    }
    return () => {
      if (--locks > 0) return;
      html.style.overflow = unlocked.overflow;
      body.style.paddingRight = unlocked.paddingRight;
      html.style.removeProperty("--scroll-lock-gap");
    };
  }, [on]);
}

/**
 * The sheet itself. It slides in from its edge on the sheet role while the scrim fades in,
 * and back out when it closes, the scrim clearing with it. With reduced motion it fades where it
 * rests. On phones it follows a swipe down and closes past a point or on a flick. Focus goes to
 * an element marked data-autofocus, else the first thing to act on, else the sheet.
 */
export function SheetContent({ children, side = "right", size = "md", showClose = true, className }: SheetContentProps) {
  const phone = React.useContext(Phone);
  const edge: Side = phone ? "bottom" : side;
  const [portal, setPortal] = React.useState<HTMLDivElement | null>(null);
  const [panel, setPanel] = React.useState<HTMLDivElement | null>(null);
  // Reduced motion as Motion has it (the device's, or MotionRoot's in-app setting): the popup's CSS role reads it from data-reduce.
  const reduce = useReducedMotionConfig();
  useScrollLock(!phone && !!panel);

  // While it's on screen, what must stay usable on top of it (the toast stack, a menu) renders
  // inside its layer, which Base UI counts as part of the sheet.
  React.useEffect(() => {
    if (panel && portal) return openModal({ element: portal, edge });
  }, [panel, portal, edge]);

  // An element marked data-autofocus wins; otherwise Base UI's choice: the first thing to act on,
  // or the sheet itself when it was opened by touch, so no keyboard springs up.
  const initialFocus = () => panel?.querySelector<HTMLElement>("[data-autofocus], [autofocus]") ?? true;
  const inside = (
    <PanelInside phone={phone} showClose={showClose} close={<Dialog.Close render={closeButton} />}>
      {children}
    </PanelInside>
  );

  if (phone)
    return (
      <Drawer.Portal ref={setPortal}>
        {/* The scrim clears as the sheet is swiped down. */}
        <Drawer.Backdrop className="motion-scrim absolute inset-0 z-overlay min-h-dvh bg-scrim" />
        <Drawer.Viewport className="fixed inset-0 z-overlay">
          <Drawer.Popup
            ref={setPanel}
            data-reduce={reduce || undefined}
            initialFocus={initialFocus}
            className={cn("motion-drawer fixed text-fg-default outline-none", panelClass(edge, size, phone, className))}
          >
            {inside}
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    );
  return (
    <Dialog.Portal ref={setPortal}>
      {/* Against the body, not the screen (Base UI's setup), so from iOS 26 it also dims the page under
          Safari's toolbars; at least a screen tall, for a page shorter than the screen. */}
      <Dialog.Backdrop className="motion-scrim absolute inset-0 z-overlay min-h-dvh bg-scrim" />
      <Dialog.Popup
        ref={setPanel}
        data-reduce={reduce || undefined}
        data-side={edge}
        initialFocus={initialFocus}
        className={cn("motion-sheet fixed z-overlay text-fg-default outline-none", panelClass(edge, size, phone, className))}
      >
        {inside}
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
      <Phone.Provider value={phone}>
        <div className="absolute inset-0 overflow-hidden text-fg-default">
          <div className="absolute inset-0 bg-scrim" />
          <div role="dialog" className={cn("absolute", panelClass(phone ? "bottom" : side, size, phone, className))}>
            <PanelInside phone={phone} showClose={showClose} close={closeButton}>
              {children}
            </PanelInside>
          </div>
        </div>
      </Phone.Provider>
    </Still.Provider>
  );
}

/* ---------- Header, title, description, footer ---------- */

/** The top of the sheet: its title and description. It stays in place as the body scrolls. */
export function SheetHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  const phone = React.useContext(Phone);
  return (
    <div className={cn("sticky top-0 -mx-6 flex shrink-0 flex-col gap-1 bg-surface-1 px-6 pr-16 pb-4", phone ? "pt-0" : "pt-6", className)}>{children}</div>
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
