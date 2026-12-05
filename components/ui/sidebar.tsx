// morph-ds sidebar 0cd03471. Its guide is sidebar.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { PanelLeft } from "lucide-react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotionConfig, useTransform, type MotionValue } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Icon, type IconElement } from "@/components/ui/icon";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Tooltip } from "@/components/ui/tooltip";

/* ---------- The screen: phone, tablet or laptop ---------- */

// The layout foundation: a bottom sheet on phones (under md), the rail on tablets (md),
// the sidebar from lg. The app shell answers to the screen; the parts inside don't.
type Screen = "phone" | "tablet" | "laptop";
const phoneQuery = "(width < 48rem)";
const tabletQuery = "(width < 64rem)";
const subscribeScreen = (onChange: () => void) => {
  const queries = [window.matchMedia(phoneQuery), window.matchMedia(tabletQuery)];
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
};
const readScreen = (): Screen => (window.matchMedia(phoneQuery).matches ? "phone" : window.matchMedia(tabletQuery).matches ? "tablet" : "laptop");
const useScreen = () => React.useSyncExternalStore(subscribeScreen, readScreen, () => "laptop" as const);

/** The choice is kept in shadcn's cookie, so a server can read it and render the right width at once. */
const cookie = "sidebar_state";
const remember = (open: boolean) => {
  document.cookie = `${cookie}=${open}; path=/; max-age=${60 * 60 * 24 * 7}`;
};

/* ---------- The provider ---------- */

type State = {
  screen: Screen;
  /** Folded to the rail (or hidden, for an icon-less sidebar). Never on phones. */
  collapsed: boolean;
  toggle: () => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  /** The element links render as: the app's own link (Next's Link), or <a>. */
  link: React.ElementType;
  navId: string;
};
const Ctx = React.createContext<State | null>(null);
/** Inside the phone's sheet: never collapsed, and choosing a page closes it. */
const InSheet = React.createContext(false);
/** Whether places sit hidden below the scrolling middle, under the footer: then the footer shows its line. */
const Below = React.createContext<{ below: boolean | null; setBelow: (below: boolean) => void } | null>(null);
/**
 * Folded to the rail: labels hidden, icons only. Hidden keeps whichever look it had before it hid,
 * so a rail that hides leaves as a rail, and a whole sidebar as a whole one.
 */
const Rail = React.createContext(false);
/** Sliding in from hidden: labels change at once, out of sight, rather than fading as it starts. */
const Arriving = React.createContext(false);
/** The current page's fill, held back (0) while the sidebar arrives from hidden. */
const FillGate = React.createContext<MotionValue<number> | number>(1);

const use = (part: string) => {
  const value = React.useContext(Ctx);
  if (!value) throw new Error(`${part} must be inside a <SidebarProvider>`);
  return value;
};

/** The sidebar's state, for parts of the app that change with it. */
export function useSidebar() {
  const { screen, collapsed, toggle, openMobile, setOpenMobile } = use("useSidebar");
  return { isMobile: screen === "phone", state: collapsed ? ("collapsed" as const) : ("expanded" as const), toggleSidebar: toggle, openMobile, setOpenMobile };
}

export type SidebarProviderProps = {
  children: React.ReactNode;
  /** Expanded on laptops when nothing is remembered. Pass the sidebar_state cookie's value here to render the remembered width at once. */
  defaultOpen?: boolean;
  /** Controlled expanded state, on laptops and tablets. Left out, a tablet starts in the rail whatever defaultOpen says. */
  open?: boolean;
  /** Runs with the new state when it's expanded or collapsed: the trigger, Ctrl B, or the rail. */
  onOpenChange?: (open: boolean) => void;
  /** The app's link component, so pages change without a reload and the fill can crossfade: Next's Link. Plain <a> by default. */
  link?: React.ElementType;
  className?: string;
};

/**
 * Holds the sidebar's state and lays out the app: the sidebar beside SidebarInset,
 * filling the screen. Ctrl B (⌘ B on Mac) collapses and expands it, except while typing.
 */
export function SidebarProvider({ children, defaultOpen = true, open: controlled, onOpenChange, link = "a", className }: SidebarProviderProps) {
  const screen = useScreen();
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const [tabletOpen, setTabletOpen] = React.useState(false);
  const [openMobile, setOpenMobile] = React.useState(false);
  const open = controlled ?? uncontrolled;
  // A tablet starts in the rail and keeps its own state, unless the app controls it: then what the
  // app says goes on tablets as on laptops, so the app's own control (or a stage's) works on both.
  const tabletExpanded = controlled ?? tabletOpen;
  const collapsed = screen === "phone" ? false : screen === "tablet" ? !tabletExpanded : !open;
  const navId = React.useId();
  // A shell shown inside another (a preview of an app in a docs page) answers Ctrl B only while
  // focus is inside it, and the outer one then leaves it alone, so one press moves one sidebar.
  const nested = React.useContext(Ctx) !== null;
  const root = React.useRef<HTMLDivElement>(null);

  const toggle = React.useCallback(() => {
    if (screen === "phone") return setOpenMobile((o) => !o);
    if (screen === "tablet") {
      // The cookie is the laptop's width, so a tablet's change isn't remembered.
      setTabletOpen(!tabletExpanded);
      return onOpenChange?.(!tabletExpanded);
    }
    setUncontrolled(!open);
    // The cookie is the app's own sidebar; a preview's shell inside it leaves it alone.
    if (!nested) remember(!open);
    onOpenChange?.(!open);
  }, [screen, open, tabletExpanded, onOpenChange, nested]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "b") return;
      if (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable]")) return;
      const shell = document.activeElement?.closest("[data-sidebar-shell]");
      if (nested ? shell !== root.current : shell && shell !== root.current) return;
      e.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, nested]);

  const value = React.useMemo<State>(
    () => ({ screen, collapsed, toggle, openMobile, setOpenMobile, link, navId }),
    [screen, collapsed, toggle, openMobile, link, navId],
  );
  return (
    <Ctx.Provider value={value}>
      <div ref={root} data-sidebar-shell="" data-state={collapsed ? "collapsed" : "expanded"} className={cn("flex h-dvh w-full overflow-hidden bg-surface-0", className)}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

/* ---------- The sidebar ---------- */

export type SidebarProps = {
  children: React.ReactNode;
  /** "icon" folds to the 64px rail (every top-level item needs an icon); "offcanvas" hides it; "none" never collapses. */
  collapsible?: "icon" | "offcanvas" | "none";
  /** Names the navigation for screen readers. */
  label?: string;
  className?: string;
};

/**
 * The navigation itself: on the canvas, with no fill or edge of its own. 240px wide;
 * collapsed, it narrows to the rail on the layout spring while labels fade, and icons
 * stay where they are. On phones it opens as a bottom sheet.
 */
export function Sidebar({ children, collapsible = "icon", label = "Main", className }: SidebarProps) {
  const { screen, collapsed: wanted, openMobile, setOpenMobile, navId } = use("Sidebar");
  const collapsed = collapsible !== "none" && wanted;
  const hidden = collapsed && collapsible === "offcanvas";
  const nav = React.useRef<HTMLElement>(null);
  const last = React.useRef<{ width: number; hidden: boolean } | null>(null);
  const reduce = useReducedMotionConfig();
  // Unknown (null) until the middle has been measured, before the first paint.
  const [below, setBelow] = React.useState<boolean | null>(null);
  const belowValue = React.useMemo(() => ({ below, setBelow }), [below]);
  const foldNow = collapsed && collapsible === "icon";
  const [heldFold, setHeldFold] = React.useState(foldNow);
  if (!hidden && heldFold !== foldNow) setHeldFold(foldNow);
  const folded = hidden ? heldFold : foldNow;
  // Arriving from hidden, labels change at once, out of sight, rather than fading as the slide starts.
  // It's known in the render that starts the move (the sidebar last settled hidden and isn't now), so
  // they're right in its first frame. With reduced motion too: the width jumps, and labels mustn't
  // fade out inside the rail.
  const [settledHidden, setSettledHidden] = React.useState(hidden);
  const arriving = settledHidden && !hidden;

  /*
   * The motion: one spring on one value, the width, and everything else follows from it.
   * `width` is the nav's width in px while it moves (at rest, -1: its class decides). The
   * content's slide is worked out from it every frame, so the two can't drift apart, and the
   * current page's fill waits behind `fill` until the sidebar has arrived. All motion values:
   * nothing here waits on React to render.
   */
  const width = useMotionValue(-1);
  // While hiding or showing: the open and hidden widths it slides between (0 when not sliding).
  const open = useMotionValue(0);
  const sliver = useMotionValue(0);
  // Where the content rests: in place, or hidden just out of sight past the 8px edge.
  const rest = useMotionValue<number | string>(hidden ? "-100%" : 0);
  const fill = useMotionValue(1);
  const navWidth = useTransform(() => (width.get() < 0 ? "" : `${width.get()}px`));
  // Hiding or showing, the content's right side rides the edge, so it's seen to leave and arrive.
  // Measured by the open width, not the content's: a rail (64px) hiding moves its icons with the edge.
  const x = useTransform(() => {
    const w = width.get();
    const o = open.get();
    const v = sliver.get();
    return o > 0 && w >= 0 ? ((w - v) / (o - v) - 1) * o : rest.get();
  });
  // Arriving from hidden, the fill doesn't slide in with the rest: it fades in once the sidebar is
  // there (within 2px), not with the slide and not after the spring's last settling pixel.
  const target = React.useRef<number | null>(null);
  const showFill = React.useCallback(() => {
    target.current = null;
    if (fill.get() < 1 && !fill.isAnimating()) animate(fill, 1, motionRole.fade);
  }, [fill]);
  useMotionValueEvent(width, "change", (w) => {
    if (target.current !== null && w >= 0 && Math.abs(target.current - w) <= 2) showFill();
  });

  React.useLayoutEffect(() => {
    const el = nav.current;
    if (!el) return;
    // Where it was: mid-move, where it is now; otherwise where it last rested.
    const now = width.get();
    // Measures where its class puts it; the width value sets it again before the next paint.
    el.style.removeProperty("width");
    const to = el.offsetWidth;
    const was = last.current;
    last.current = { width: to, hidden };
    setSettledHidden(hidden);
    const settle = () => {
      open.set(0);
      rest.set(hidden ? "-100%" : 0);
      width.set(-1);
      showFill();
    };
    const from = now >= 0 ? now : was?.width;
    const sliding = !!was && (hidden !== was.hidden || open.get() > 0);
    const revealing = sliding && !hidden;
    // The fill goes at once as the sidebar starts to arrive, out of sight; with reduced motion it
    // then just fades in, as the width jumps.
    if (revealing) fill.jump(0);
    if (!was || from === undefined || from === to || reduce) return settle();
    open.set(sliding ? (hidden ? Math.max(from, was.width) : to) : 0);
    sliver.set(hidden ? to : Math.min(from, was.width));
    rest.set(hidden ? "-100%" : 0);
    target.current = revealing ? to : null;
    width.jump(from);
    const move = animate(width, to, motionRole.layout);
    move.finished.then(settle);
    return () => move.stop();
  }, [collapsed, hidden, reduce, fill, open, rest, showFill, sliver, width]);

  if (screen === "phone") {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent side="left" showClose={false}>
          <SheetTitle className="sr-only">{label}</SheetTitle>
          <InSheet.Provider value={true}>
            <nav id={navId} aria-label={label} className="flex min-h-0 flex-col">
              <Below.Provider value={belowValue}>{children}</Below.Provider>
            </nav>
          </InSheet.Provider>
        </SheetContent>
      </Sheet>
    );
  }
  // Hidden, it keeps an 8px sliver, so the panel beside it keeps its margin on every side.
  return (
    <motion.nav
      ref={nav}
      id={navId}
      style={{ width: navWidth }}
      aria-label={label}
      data-collapsed={collapsed || undefined}
      inert={hidden}
      className={cn("flex h-full shrink-0 flex-col overflow-hidden", hidden ? "w-2" : collapsed ? "w-rail" : "w-sidebar", className)}
    >
      <Rail.Provider value={folded}>
        <Arriving.Provider value={arriving}>
          <FillGate.Provider value={fill}>
          {/* Hiding moves the content out whole: it keeps its width, so nothing reflows or truncates,
              and slides out with the edge on the layout spring, clipped by it, so it's seen to leave.
              It doesn't fade: a fade outruns the slide and the content is gone before it has moved.
              With reduced motion the width jumps, so hiding is at once. Every kind keeps this one
              wrapper, so a change of kind moves the items rather than rebuilding them. The effect
              above moves it. */}
          <motion.div
            style={{ x }}
            // Hidden after the rail, it keeps the rail's width, so its rows and fill keep the rail's shape as it leaves.
            className={cn("flex h-full shrink-0 flex-col", collapsible === "offcanvas" ? (folded ? "w-rail" : "w-sidebar") : "w-full")}
          >
            <Below.Provider value={belowValue}>{children}</Below.Provider>
          </motion.div>
          </FillGate.Provider>
        </Arriving.Provider>
      </Rail.Provider>
    </motion.nav>
  );
}

/** How labels fade as the sidebar folds: on the fade role, or at once while it arrives from hidden, out of sight. */
const useFoldFade = () => (React.useContext(Arriving) ? motionRole.instant : motionRole.fade);

/** Whether labels show here: folded to the rail (or hidden after it), they fade out. Never in the phone's sheet. */
const useFolded = () => {
  const inSheet = React.useContext(InSheet);
  const folded = React.useContext(Rail);
  return folded && !inSheet;
};

/**
 * The top: the product's mark, then its name. 24px in, so a 16px mark lines up with the
 * icons below. In the rail the mark stays and everything after it fades. What follows the
 * mark fills the row, so a SidebarTrigger given ml-auto sits at its end.
 */
export function SidebarHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  const folded = useFolded();
  const fade = useFoldFade();
  const [mark, ...rest] = React.Children.toArray(children);
  return (
    <div className={cn("flex h-header shrink-0 items-center gap-2 px-6 whitespace-nowrap *:first:shrink-0", className)}>
      {mark}
      {rest.length > 0 && (
        <motion.span initial={false} animate={{ opacity: folded ? 0 : 1 }} transition={fade} className="flex min-w-0 flex-1 items-center gap-2">
          {rest}
        </motion.span>
      )}
    </div>
  );
}

/** The scrolling middle, holding the groups. */
export function SidebarContent({ children, className }: { children: React.ReactNode; className?: string }) {
  const folded = useFolded();
  const setBelow = React.useContext(Below)?.setBelow;
  const box = React.useRef<HTMLDivElement>(null);
  const count = React.Children.count(children);
  // Tells the footer whether places are hidden below, as it scrolls and as it or its groups change size;
  // first before the page is painted, so the footer never shows a line it then takes back.
  React.useLayoutEffect(() => {
    const el = box.current;
    if (!el || !setBelow) return;
    const check = () => setBelow(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
    check();
    const sizes = new ResizeObserver(check);
    sizes.observe(el);
    for (const child of Array.from(el.children)) sizes.observe(child);
    el.addEventListener("scroll", check, { passive: true });
    return () => {
      sizes.disconnect();
      el.removeEventListener("scroll", check);
    };
  }, [setBelow, count]);
  return (
    // In the rail a scrollbar would take the icons' room and push them off centre, so there it scrolls without one.
    <div ref={box} className={cn("min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-4 pb-3", folded ? "scrollbar-hidden" : "scrollbar-quiet", className)}>
      {children}
    </div>
  );
}

/**
 * The bottom: settings, the account. Its hairline shows only while places are hidden below the
 * middle, under it; with everything in view the space above it is separation enough. The line
 * fades in and out as a colour change.
 */
export function SidebarFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  // In the phone's sheet the whole navigation scrolls as one, so nothing is ever hidden under the footer: no line.
  const inSheet = React.useContext(InSheet);
  const measured = React.useContext(Below)?.below ?? null;
  const below = inSheet ? false : measured;
  // Its first measured state is just there; from the first change on, changes fade.
  const [first, setFirst] = React.useState<boolean | null>(null);
  if (first === null && below !== null) setFirst(below);
  const [fades, setFades] = React.useState(false);
  if (!fades && first !== null && below !== null && below !== first) setFades(true);
  return (
    <div className={cn("shrink-0 border-t px-4 pt-2 pb-3", fades && "transition-state", below ? "border-line-subtle" : "border-transparent", className)}>
      {children}
    </div>
  );
}

/* ---------- Groups ---------- */

const GroupLabel = React.createContext<string | undefined>(undefined);

/** A set of places under one label. Each group after the first stands a group's space apart from the one before. */
export function SidebarGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const id = React.useId();
  return (
    <GroupLabel.Provider value={id}>
      <div role="group" aria-labelledby={id} className={cn("flex flex-col not-first:mt-group", className)}>
        {children}
      </div>
    </GroupLabel.Provider>
  );
}

/** A group's name, in small tertiary text. It fades out in the rail, keeping its space. */
export function SidebarGroupLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  const id = React.useContext(GroupLabel);
  const folded = useFolded();
  const fade = useFoldFade();
  return (
    <motion.div
      id={id}
      initial={false}
      animate={{ opacity: folded ? 0 : 1 }}
      transition={fade}
      className={cn("flex h-8 items-end px-2 pb-1.5 text-label-sm whitespace-nowrap text-fg-tertiary", className)}
    >
      {children}
    </motion.div>
  );
}

/** A group's items, under its label. */
export function SidebarGroupContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

/** A list of places. */
export function SidebarMenu({ children, className }: { children: React.ReactNode; className?: string }) {
  return <ul className={cn("flex flex-col gap-0.5", className)}>{children}</ul>;
}

/* ---------- Items ---------- */

/** One place. */
export function SidebarMenuItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <li className={cn("relative", className)}>{children}</li>;
}

const row =
  "relative flex w-full touch-row items-center gap-2 rounded-control px-2 text-left text-body-sm whitespace-nowrap text-fg-secondary transition-state outline-none focus-ring hover:text-fg-default";

/**
 * The current page's fill. Choosing another page crossfades it: it fades out where it was and in
 * where it lands, on the fade role, and never travels (sliding, it crossed the empty space between a
 * group and the footer). Reduced motion keeps the fade, as it keeps every fade.
 */
function Marker() {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={motionRole.fade}
      aria-hidden="true"
      className="absolute inset-0 rounded-control bg-lift-hover"
    />
  );
}

/** In the phone's sheet, the current page takes focus when the sheet opens (the Sheet honours data-autofocus). */
const useFocusHere = (isActive: boolean) => React.useContext(InSheet) && isActive;

/** Closes the phone's sheet as soon as a page is chosen. */
const useChoose = () => {
  const { setOpenMobile } = use("Sidebar item");
  const inSheet = React.useContext(InSheet);
  return () => {
    if (inSheet) setOpenMobile(false);
  };
};

export type SidebarMenuButtonProps = {
  /** The label. */
  children: React.ReactNode;
  /** Where it goes. Without href it's a button (onClick). */
  href?: string;
  /** A Lucide icon element, <Inbox />. Every top-level item needs one for the rail. */
  icon?: IconElement;
  /** The current page: the fill sits on it and links say aria-current="page". */
  isActive?: boolean;
  /** A count at the end, in tertiary text. */
  badge?: React.ReactNode;
  /** The name shown in the rail's tooltip; the label when it's text. */
  tooltip?: string;
  /** Runs when it's pressed: for a button; with href, a link goes there too. */
  onClick?: (event: React.MouseEvent) => void;
  className?: string;
};

/**
 * A place: 32px on every screen, the whole row its tap area; secondary text, hover on lift. The current one has the
 * fill and default text. In the rail its icon names itself in a tooltip.
 */
export function SidebarMenuButton({ children, href, icon, isActive = false, badge, tooltip, onClick, className }: SidebarMenuButtonProps) {
  const { link: Link } = use("SidebarMenuButton");
  const folded = useFolded();
  const fade = useFoldFade();
  const choose = useChoose();
  const focusHere = useFocusHere(isActive);
  const gate = React.useContext(FillGate);
  const name = tooltip ?? (typeof children === "string" ? children : undefined);
  // In the rail the name is the item's label, so the tooltip doesn't read it out a second time.
  const railName = folded && name ? { "aria-label": name } : {};
  const content = (
    <>
      {/* Not on the first render: a page arrives with its fill already there. */}
      {/* The fill crossfades from page to page, and waits behind the gate while the sidebar arrives. */}
      <motion.span aria-hidden="true" style={{ opacity: gate }} className="pointer-events-none absolute inset-0">
        <AnimatePresence initial={false}>{isActive && <Marker key="marker" />}</AnimatePresence>
      </motion.span>
      {icon && <Icon icon={icon} className="relative" />}
      <motion.span initial={false} animate={{ opacity: folded ? 0 : 1 }} transition={fade} className="relative min-w-0 flex-1 truncate">
        {children}
      </motion.span>
      {badge !== undefined && (
        <motion.span initial={false} animate={{ opacity: folded ? 0 : 1 }} transition={fade} className="relative text-caption text-fg-tertiary">
          {badge}
        </motion.span>
      )}
    </>
  );
  const classes = cn(row, isActive ? "text-fg-default" : "hover:bg-lift", className);
  const element = href ? (
    <Link href={href} {...railName} data-autofocus={focusHere || undefined} aria-current={isActive ? "page" : undefined} className={classes} onClick={(e: React.MouseEvent) => (onClick?.(e), choose())}>
      {content}
    </Link>
  ) : (
    <button type="button" {...railName} data-autofocus={focusHere || undefined} aria-current={isActive ? "page" : undefined} className={classes} onClick={(e) => (onClick?.(e), choose())}>
      {content}
    </button>
  );
  // The tooltip stays mounted and only switches on in the rail, so the item isn't rebuilt
  // (its label can fade, and focus stays put) when the sidebar collapses.
  return name ? (
    <Tooltip content={name} side="right" disabled={!folded}>
      {element}
    </Tooltip>
  ) : (
    element
  );
}

/* ---------- The sections of the current page ---------- */

export type SidebarSectionsProps = {
  /** The page's sections, by the id of their element. */
  sections: readonly { id: string; label: string }[];
  className?: string;
};

/** False on the server and while hydrating; true afterwards. Things that appear on a page load are already there; later they arrive. */
const noop = () => () => {};
const useLoaded = () => React.useSyncExternalStore(noop, () => true, () => false);

/** The section in view: the last one whose top has passed a third of the way down the screen, or the last at the very end. */
function sectionInView(ids: readonly string[], scroller: Element | null) {
  let index = 0;
  ids.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight / 3) index = i;
  });
  if (scroller && scroller.scrollHeight > scroller.clientHeight && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) index = ids.length - 1;
  return index;
}

/**
 * The current page's sections, listed under it on a hairline, for long pages such as a
 * component's. A line beside them follows the section in view as the page scrolls.
 * Render it inside the current page's SidebarMenuItem, after its button.
 */
export function SidebarSections({ sections, className }: SidebarSectionsProps) {
  const [current, setCurrent] = React.useState(0);
  const markId = React.useId();
  const folded = useFolded();
  const loaded = useLoaded();
  const ids = React.useMemo(() => sections.map((s) => s.id), [sections]);

  React.useEffect(() => {
    const onScroll = (e: Event) => {
      const target = e.target instanceof Element ? e.target : document.scrollingElement;
      setCurrent(sectionInView(ids, target));
    };
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  // In the rail the sections fold away on the layout spring, so the places below move up
  // smoothly instead of jumping.
  return (
    <motion.div
      initial={loaded ? { height: 0 } : false}
      animate={{ height: folded ? 0 : "auto" }}
      transition={motionRole.layout}
      inert={folded}
      className="overflow-hidden"
    >
      {/* The tree line runs under the first letter of the page above; the section in view is
          marked by a short line on it, the height of the text, travelling on the layout spring. */}
      <ul className={cn("mt-1 mb-0.5 ml-2 flex flex-col border-l border-line-subtle", className)}>
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={i === current ? "location" : undefined}
              className={cn(
                "relative flex h-7 items-center rounded-control pr-2 pl-3 text-caption whitespace-nowrap transition-state outline-none focus-ring hover:text-fg-default",
                i === current ? "text-fg-default" : "text-fg-tertiary",
              )}
            >
              {i === current && (
                <motion.span layoutId={markId} transition={motionRole.layout} aria-hidden="true" className="absolute inset-y-1.5 -left-px w-px bg-current" />
              )}
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ---------- Around it ---------- */

/** The content beside the sidebar, on a raised panel; it scrolls, the sidebar stays put. Flush on phones. */
export function SidebarInset({ children, className }: { children: React.ReactNode; className?: string }) {
  const { screen } = use("SidebarInset");
  return (
    <main
      className={cn(
        "flex min-w-0 flex-1 flex-col overflow-y-auto scrollbar-quiet scrollbar-balanced",
        screen === "phone" ? "bg-surface-0" : "m-2 ml-0 rounded-panel border border-line-subtle bg-surface-1",
        className,
      )}
    >
      {children}
    </main>
  );
}

/** Collapses and expands the sidebar; on phones, opens it. Its tooltip names Ctrl B. */
export function SidebarTrigger({ className }: { className?: string }) {
  const { screen, collapsed, openMobile, toggle, navId } = use("SidebarTrigger");
  const expanded = screen === "phone" ? openMobile : !collapsed;
  const label = screen === "phone" ? "Open navigation" : collapsed ? "Expand the sidebar" : "Collapse the sidebar";
  const button = (
    <Button variant="ghost" size="sm" icon={<PanelLeft />} label={label} aria-expanded={expanded} aria-controls={navId} onClick={toggle} className={className} />
  );
  return screen === "phone" ? (
    button
  ) : (
    <Tooltip content={label} shortcut={["mod", "B"]} side="bottom">
      {button}
    </Tooltip>
  );
}
