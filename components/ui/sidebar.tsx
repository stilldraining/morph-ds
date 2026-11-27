// morph-ds sidebar b0b9bc3b. Its guide is sidebar.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { ChevronDown, ChevronRight, PanelLeft } from "lucide-react";
import { animate, motion, useReducedMotionConfig } from "motion/react";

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
  markerId: string;
  navId: string;
};
const Ctx = React.createContext<State | null>(null);
/** Inside the phone's sheet: never collapsed, and choosing a page closes it. */
const InSheet = React.createContext(false);
/** Collapsing folds to the rail (collapsible "icon"): labels fade and pages fold away. Hiding instead moves everything out as one piece. */
const Rail = React.createContext(false);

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
  /** Controlled expanded state, on laptops. */
  open?: boolean;
  /** Runs with the new state when it's expanded or collapsed: the trigger, Ctrl B, or the rail. */
  onOpenChange?: (open: boolean) => void;
  /** The app's link component, so pages change without a reload and the marker can travel: Next's Link. Plain <a> by default. */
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
  const collapsed = screen === "phone" ? false : screen === "tablet" ? !tabletOpen : !open;
  const markerId = React.useId();
  const navId = React.useId();
  // A shell shown inside another (a preview of an app in a docs page) answers Ctrl B only while
  // focus is inside it, and the outer one then leaves it alone, so one press moves one sidebar.
  const nested = React.useContext(Ctx) !== null;
  const root = React.useRef<HTMLDivElement>(null);

  const toggle = React.useCallback(() => {
    if (screen === "phone") return setOpenMobile((o) => !o);
    if (screen === "tablet") return setTabletOpen((o) => !o);
    setUncontrolled(!open);
    // The cookie is the app's own sidebar; a preview's shell inside it leaves it alone.
    if (!nested) remember(!open);
    onOpenChange?.(!open);
  }, [screen, open, onOpenChange, nested]);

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
    () => ({ screen, collapsed, toggle, openMobile, setOpenMobile, link, markerId, navId }),
    [screen, collapsed, toggle, openMobile, link, markerId, navId],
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

/** Sets a width without React, so the next class takes over once a move ends. */
const clearWidth = (el: HTMLElement) => el.style.removeProperty("width");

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
  const last = React.useRef<number | null>(null);
  const reduce = useReducedMotionConfig();

  React.useLayoutEffect(() => {
    const el = nav.current;
    if (!el) return;
    clearWidth(el);
    const to = el.offsetWidth;
    const from = last.current;
    last.current = to;
    if (from === null || from === to || reduce) return;
    // Hold the old width before the browser paints: the move's first frame comes a frame later,
    // and the new width would otherwise flash for one frame.
    el.style.width = `${from}px`;
    const move = animate(el, { width: [from, to] }, motionRole.layout);
    move.then(() => clearWidth(el));
    return () => move.stop();
  }, [collapsed, hidden, reduce]);

  if (screen === "phone") {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent side="left" showClose={false}>
          <SheetTitle className="sr-only">{label}</SheetTitle>
          <InSheet.Provider value={true}>
            <nav id={navId} aria-label={label} className="flex min-h-0 flex-col">
              {children}
            </nav>
          </InSheet.Provider>
        </SheetContent>
      </Sheet>
    );
  }
  // Hidden, it keeps an 8px sliver, so the panel beside it keeps its margin on every side.
  return (
    <nav
      ref={nav}
      id={navId}
      aria-label={label}
      data-collapsed={collapsed || undefined}
      inert={hidden}
      className={cn("flex h-full shrink-0 flex-col overflow-hidden", hidden ? "w-2" : collapsed ? "w-rail" : "w-sidebar", className)}
    >
      <Rail.Provider value={collapsible === "icon"}>
        {/* Hiding moves the content out whole: it keeps its width, so nothing reflows or truncates,
            slides out with the edge on the layout spring and fades on the fade role. Every kind keeps
            this one wrapper, so a change of kind moves the items rather than rebuilding them. */}
        <motion.div
          initial={false}
          animate={{ x: hidden ? "-100%" : 0, opacity: hidden ? 0 : 1 }}
          transition={{ default: motionRole.layout, opacity: motionRole.fade }}
          className={cn("flex h-full shrink-0 flex-col", collapsible === "offcanvas" ? "w-sidebar" : "w-full")}
        >
          {children}
        </motion.div>
      </Rail.Provider>
    </nav>
  );
}

/** Whether labels show here: collapsed to the rail, they fade out. */
const useFolded = () => {
  const { collapsed } = use("Sidebar part");
  const inSheet = React.useContext(InSheet);
  const rail = React.useContext(Rail);
  return collapsed && !inSheet && rail;
};

/**
 * The top: the product's mark, then its name. 24px in, so a 16px mark lines up with the
 * icons below. In the rail the mark stays and everything after it fades. What follows the
 * mark fills the row, so a SidebarTrigger given ml-auto sits at its end.
 */
export function SidebarHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  const folded = useFolded();
  const [mark, ...rest] = React.Children.toArray(children);
  return (
    <div className={cn("flex h-header shrink-0 items-center gap-2 px-6 whitespace-nowrap *:first:shrink-0", className)}>
      {mark}
      {rest.length > 0 && (
        <motion.span initial={false} animate={{ opacity: folded ? 0 : 1 }} transition={motionRole.fade} className="flex min-w-0 flex-1 items-center gap-2">
          {rest}
        </motion.span>
      )}
    </div>
  );
}

/** The scrolling middle, holding the groups. */
export function SidebarContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("min-h-0 flex-1 scrollbar-quiet overflow-x-hidden overflow-y-auto px-4 pb-3", className)}>{children}</div>;
}

/** The bottom, above a hairline: settings, the account. */
export function SidebarFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("shrink-0 border-t border-line-subtle px-4 pt-2 pb-3", className)}>{children}</div>;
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
  return (
    <motion.div
      id={id}
      initial={false}
      animate={{ opacity: folded ? 0 : 1 }}
      transition={motionRole.fade}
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

type ItemState = {
  /** The item has pages under it (a SidebarMenuSub). */
  hasSub: boolean;
  subOpen: boolean;
  setSubOpen: (open: boolean) => void;
  subId: string;
  /** One of its pages is current. */
  childActive: boolean;
  addActiveChild: () => () => void;
};
const Item = React.createContext<ItemState | null>(null);

/** Whether a SidebarMenuSubButton marked isActive sits in this item's pages. Looks through the sidebar's own parts only. */
function hasActivePage(children: React.ReactNode): boolean {
  return React.Children.toArray(children).some((child) => {
    if (!React.isValidElement<{ children?: React.ReactNode; isActive?: boolean }>(child)) return false;
    if (child.type === SidebarMenuSubButton) return !!child.props.isActive;
    if (child.type === SidebarMenuSub || child.type === SidebarMenuSubItem) return hasActivePage(child.props.children);
    return false;
  });
}

export type SidebarMenuItemProps = {
  children: React.ReactNode;
  /** Its pages start open. They also open by themselves while one of them is current. */
  defaultOpen?: boolean;
  className?: string;
};

/** One place, and the pages under it if it has any. */
export function SidebarMenuItem({ children, defaultOpen = false, className }: SidebarMenuItemProps) {
  const [touched, setTouched] = React.useState<boolean | null>(null);
  const [activeChildren, setActiveChildren] = React.useState(0);
  const subId = React.useId();
  const hasSub = React.Children.toArray(children).some((child) => React.isValidElement(child) && child.type === SidebarMenuSub);
  // A current page under it, seen while rendering (so the server gets it right) or reported
  // by a page wrapped in a component of the app's own.
  const childActive = activeChildren > 0 || hasActivePage(children);
  const subOpen = touched ?? (defaultOpen || childActive);
  const addActiveChild = React.useCallback(() => {
    setActiveChildren((n) => n + 1);
    return () => setActiveChildren((n) => n - 1);
  }, []);
  const value = React.useMemo<ItemState>(
    () => ({ hasSub, subOpen, setSubOpen: setTouched, subId, childActive, addActiveChild }),
    [hasSub, subOpen, subId, childActive, addActiveChild],
  );
  return (
    <Item.Provider value={value}>
      <li className={cn("relative", className)}>{children}</li>
    </Item.Provider>
  );
}

const row =
  "relative flex w-full touch-row items-center gap-2 rounded-control px-2 text-left text-body-sm whitespace-nowrap text-fg-secondary transition-state outline-none focus-ring hover:text-fg-default";

/** The current page's fill: one element that travels from page to page on the layout spring. */
function Marker() {
  const { markerId } = use("Sidebar marker");
  return <motion.span layoutId={markerId} transition={motionRole.layout} aria-hidden="true" className="absolute inset-0 rounded-control bg-lift-hover" />;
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
  /** The current page: the marker sits on it and links say aria-current="page". */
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
 * A place: 32px (44 on touch), secondary text, hover on lift. The current one has the
 * travelling marker and default text. In the rail its icon names itself in a tooltip.
 */
export function SidebarMenuButton({ children, href, icon, isActive = false, badge, tooltip, onClick, className }: SidebarMenuButtonProps) {
  const { link: Link } = use("SidebarMenuButton");
  const item = React.useContext(Item);
  const folded = useFolded();
  const choose = useChoose();
  const focusHere = useFocusHere(isActive);
  // While a current page under this one is folded away (by hand, or in the rail), the marker sits here.
  const marked = isActive || ((folded || !item?.subOpen) && !!item?.childActive);
  const name = tooltip ?? (typeof children === "string" ? children : undefined);
  // In the rail the name is the item's label, so the tooltip doesn't read it out a second time.
  const railName = folded && name ? { "aria-label": name } : {};
  const content = (
    <>
      {marked && <Marker />}
      {icon && <Icon icon={icon} className="relative" />}
      <motion.span initial={false} animate={{ opacity: folded ? 0 : 1 }} transition={motionRole.fade} className="relative min-w-0 flex-1 truncate">
        {children}
      </motion.span>
      {badge !== undefined && (
        <motion.span initial={false} animate={{ opacity: folded ? 0 : 1 }} transition={motionRole.fade} className="relative text-caption text-fg-tertiary">
          {badge}
        </motion.span>
      )}
    </>
  );
  const classes = cn(row, marked ? "text-fg-default" : "hover:bg-lift", item?.hasSub && !folded && "pr-8", className);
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
  return (
    <>
      {name ? (
        <Tooltip content={name} side="right" disabled={!folded}>
          {element}
        </Tooltip>
      ) : (
        element
      )}
      {item?.hasSub && <Disclosure label={name} folded={folded} />}
    </>
  );
}

/** Opens and closes a place's pages. The chevron swaps by crossfade rather than turning. */
function Disclosure({ label, folded }: { label?: string; folded: boolean }) {
  const item = React.useContext(Item);
  if (!item) return null;
  const { subOpen, setSubOpen, subId } = item;
  return (
    <motion.button
      type="button"
      aria-expanded={subOpen}
      aria-controls={subId}
      aria-label={label ? `${label}: pages` : "Pages"}
      inert={folded}
      onClick={() => setSubOpen(!subOpen)}
      initial={false}
      animate={{ opacity: folded ? 0 : 1 }}
      transition={motionRole.fade}
      className="absolute top-1 right-1 inline-grid size-6 cursor-pointer place-items-center rounded-inline text-fg-tertiary transition-state focus-ring hover:bg-lift-hover hover:text-fg-default"
    >
      <motion.span className="col-start-1 row-start-1 inline-flex" initial={false} animate={{ opacity: subOpen ? 0 : 1 }} transition={motionRole.fade}>
        <Icon icon={ChevronRight} size="xs" />
      </motion.span>
      <motion.span className="col-start-1 row-start-1 inline-flex" initial={false} animate={{ opacity: subOpen ? 1 : 0 }} transition={motionRole.fade}>
        <Icon icon={ChevronDown} size="xs" />
      </motion.span>
    </motion.button>
  );
}

/* ---------- Pages under a place ---------- */

/** Sets a height without React, so the class takes over once a fold ends. */
const clearHeight = (el: HTMLElement) => el.style.removeProperty("height");

/** Opens and shuts on the layout spring; folded away in the rail. One level only. */
export function SidebarMenuSub({ children, className }: { children: React.ReactNode; className?: string }) {
  const item = React.useContext(Item);
  const folded = useFolded();
  const open = (item?.subOpen ?? true) && !folded;
  const box = React.useRef<HTMLDivElement>(null);
  const first = React.useRef(true);
  const reduce = useReducedMotionConfig();

  React.useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    if (first.current || reduce) {
      first.current = false;
      return;
    }
    const inner = el.firstElementChild as HTMLElement;
    const full = inner.offsetHeight;
    const move = animate(el, { height: open ? [0, full] : [full, 0] }, motionRole.layout);
    move.then(() => clearHeight(el));
    return () => move.stop();
  }, [open, reduce]);

  return (
    <div ref={box} id={item?.subId} inert={!open} className={cn("overflow-hidden", !open && "h-0")}>
      <ul className={cn("mt-1 mb-0.5 ml-2 flex flex-col gap-0.5 border-l border-line-subtle pl-1", className)}>{children}</ul>
    </div>
  );
}

/** One page under a place. */
export function SidebarMenuSubItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <li className={className}>{children}</li>;
}

/** A page under a place: like a place, without an icon. */
export function SidebarMenuSubButton({ children, href, isActive = false, onClick, className }: Omit<SidebarMenuButtonProps, "icon" | "badge" | "tooltip">) {
  const { link: Link } = use("SidebarMenuSubButton");
  const item = React.useContext(Item);
  const choose = useChoose();
  const focusHere = useFocusHere(isActive);
  const add = item?.addActiveChild;
  React.useEffect(() => (isActive && add ? add() : undefined), [isActive, add]);
  const content = (
    <>
      {isActive && <Marker />}
      <span className="relative min-w-0 flex-1 truncate">{children}</span>
    </>
  );
  const classes = cn(row, isActive ? "text-fg-default" : "hover:bg-lift", className);
  return href ? (
    <Link href={href} data-autofocus={focusHere || undefined} aria-current={isActive ? "page" : undefined} className={classes} onClick={(e: React.MouseEvent) => (onClick?.(e), choose())}>
      {content}
    </Link>
  ) : (
    <button type="button" data-autofocus={focusHere || undefined} aria-current={isActive ? "page" : undefined} className={classes} onClick={(e) => (onClick?.(e), choose())}>
      {content}
    </button>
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
