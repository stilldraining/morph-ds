"use client";

import * as React from "react";
import { Check, ChevronRight } from "lucide-react";
import { useAnimate, useReducedMotionConfig } from "motion/react";

import { anchorSupported, placeFallback, setAnchor, sideOf, type Align } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import { motionRole, timing, type Side } from "@/lib/motion";
import { Icon, type IconElement } from "@/components/ui/icon";
import { Kbd, type KeyName } from "@/components/ui/kbd";

type Keys = readonly (KeyName | (string & {}))[];
/** Where focus lands when a level opens: its first item, its last, the menu itself, or nowhere new. */
type Focus = "first" | "last" | "menu" | null;

/* ---------- Contexts: the menu as a whole, each level of it, groups and submenus ---------- */

type RootValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  contentId: string;
  triggerId: string;
  setTrigger: (el: HTMLElement | null) => void;
  getTrigger: () => HTMLElement | null;
  setFocus: (focus: Focus) => void;
  getFocus: () => Focus;
  /** Closes every level. With returnFocus, focus goes back to the trigger. */
  dismiss: (returnFocus: boolean) => void;
};
const Root = React.createContext<RootValue | null>(null);

type LevelValue = {
  /** The id of this level's open submenu, if any. */
  openSub: string | null;
  setOpenSub: (id: string | null) => void;
  /** One wait per level, for a submenu opening or closing as the pointer moves. */
  wait: (then: () => void, ms: number) => void;
  cancel: () => void;
};
const Level = React.createContext<LevelValue | null>(null);

/** A submenu's plain values, read while rendering. */
type SubValue = { id: string; open: boolean };
const Sub = React.createContext<SubValue | null>(null);
/** Its handles, used in handlers and effects only. */
type SubHandles = {
  setTrigger: (el: HTMLElement | null) => void;
  getTrigger: () => HTMLElement | null;
  setFocus: (focus: Focus) => void;
  getFocus: () => Focus;
};
const SubRefs = React.createContext<SubHandles | null>(null);

type GroupValue = { labelId: string; setLabelled: (labelled: boolean) => void };
const Group = React.createContext<GroupValue | null>(null);

type RadioValue = { value: string; onValueChange: (value: string) => void };
const Radio = React.createContext<RadioValue | null>(null);

const use = <T,>(context: React.Context<T | null>, part: string) => {
  const value = React.useContext(context);
  if (!value) throw new Error(`${part} must be inside a <DropdownMenu>`);
  return value;
};

const setRef = <T,>(ref: React.Ref<T> | undefined, value: T) => {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
};

/** The items of one level, in order, leaving out those of its submenus. */
const itemsOf = (menu: HTMLElement) => [...menu.querySelectorAll<HTMLElement>("[data-menu-item]")].filter((el) => el.closest("[role=menu]") === menu);

/** Shows a level in the top layer, invisible until its entrance starts. */
function show(menu: HTMLElement) {
  menu.style.opacity = "0";
  if (!menu.matches(":popover-open")) menu.showPopover();
}

/** Where a level grows from: its trigger's centre on the side it opened on (a submenu's item's middle). */
function growFrom(menu: HTMLElement, anchor: HTMLElement, placed: Side) {
  const t = anchor.getBoundingClientRect();
  const r = menu.getBoundingClientRect();
  const across = placed === "top" || placed === "bottom";
  const x = across ? `${Math.min(Math.max(t.left + t.width / 2 - r.left, 0), r.width)}px` : placed === "right" ? "0%" : "100%";
  const y = across ? (placed === "bottom" ? "0%" : "100%") : `${t.top + t.height / 2 - r.top}px`;
  menu.style.transformOrigin = `${x} ${y}`;
}

/* ---------- The menu ---------- */

export type DropdownMenuProps = {
  children: React.ReactNode;
  /** Controlled open state. Leave out to let the menu manage itself. */
  open?: boolean;
  /** Open when it first appears, while the menu manages itself. */
  defaultOpen?: boolean;
  /** Called with the new state when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
};

/**
 * A list of actions or choices opened from one Button. Parts follow shadcn's names;
 * item details use the system's words: icon, shortcut (keys as for Kbd) and
 * variant="danger". It opens in the browser's top layer, below its trigger and lined
 * up with its start edge, and grows out of the trigger on the reveal role.
 */
export function DropdownMenu({ children, open: controlled, defaultOpen = false, onOpenChange }: DropdownMenuProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = controlled ?? uncontrolled;
  const trigger = React.useRef<HTMLElement | null>(null);
  const focus = React.useRef<Focus>("menu");
  const contentId = React.useId();
  const triggerId = React.useId();

  const value = React.useMemo<RootValue>(() => {
    const setOpen = (next: boolean) => {
      setUncontrolled(next);
      onOpenChange?.(next);
    };
    return {
      open,
      setOpen,
      contentId,
      triggerId,
      setTrigger: (el) => {
        trigger.current = el;
      },
      getTrigger: () => trigger.current,
      setFocus: (next) => {
        focus.current = next;
      },
      getFocus: () => focus.current,
      dismiss: (returnFocus) => {
        if (returnFocus) trigger.current?.focus({ preventScroll: true });
        setOpen(false);
      },
    };
  }, [open, onOpenChange, contentId, triggerId]);

  return <Root.Provider value={value}>{children}</Root.Provider>;
}

type TriggerChildProps = {
  ref?: React.Ref<HTMLElement>;
  id?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
};

/** Wraps the one Button that opens the menu, like Tooltip. Enter, Space or ↓ open it on the first item, ↑ on the last. */
export function DropdownMenuTrigger({ children }: { children: React.ReactElement<TriggerChildProps> }) {
  const root = use(Root, "DropdownMenuTrigger");
  const child = children.props;
  return React.cloneElement(children, {
    ref: (el: HTMLElement | null) => {
      root.setTrigger(el);
      setRef(child.ref, el);
    },
    id: child.id ?? root.triggerId,
    "aria-haspopup": "menu",
    "aria-expanded": root.open,
    "aria-controls": root.contentId,
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      child.onClick?.(event);
      if (event.defaultPrevented) return;
      // A click from the keyboard (Enter or Space) lands on the first item; a pointer click on the menu itself.
      root.setFocus(event.detail === 0 ? "first" : "menu");
      root.setOpen(!root.open);
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
      child.onKeyDown?.(event);
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      root.setFocus(event.key === "ArrowDown" ? "first" : "last");
      root.setOpen(true);
    },
  } as Partial<TriggerChildProps> & Record<string, unknown>);
}

/* ---------- The surface every level shares: top layer, placement, motion and keys ---------- */

const placements = {
  "bottom-start": { side: "bottom", align: "start", className: "anchor-bottom-start" },
  "bottom-end": { side: "bottom", align: "end", className: "anchor-bottom-end" },
  "top-start": { side: "top", align: "start", className: "anchor-top-start" },
  "top-end": { side: "top", align: "end", className: "anchor-top-end" },
  submenu: { side: "right", align: "start", className: "anchor-submenu" },
} satisfies Record<string, { side: Side; align: Align; className: string }>;

type SurfaceProps = {
  id: string;
  open: boolean;
  getOwner: () => HTMLElement | null;
  getFocus: () => Focus;
  placement: keyof typeof placements;
  /** Esc, or ← in a submenu: close this level and return focus to what opened it. */
  onBack: () => void;
  /** A submenu's parent level: arriving in the submenu stops the parent from closing it. */
  onArrive?: () => void;
  labelledBy?: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * The popover surface of a menu level: bg-surface-4, a hairline, shadow-level-4 and
 * rounded-card, with a 6px inset around its rounded-control items. It opens on the reveal
 * role from the side it lands on, even after a flip, and closes with the reveal fade.
 */
function Surface({ id, open, getOwner, getFocus, placement, onBack, onArrive, labelledBy, className, children }: SurfaceProps) {
  const root = use(Root, "DropdownMenuContent");
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduce = useReducedMotionConfig();
  const run = React.useRef(0);
  const timer = React.useRef(0);
  const typed = React.useRef({ text: "", at: 0 });
  const [openSub, setOpenSub] = React.useState<string | null>(null);
  // A level that closes forgets its open submenu, so it doesn't reopen with it next time.
  const [wasOpen, setWasOpen] = React.useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) setOpenSub(null);
  }
  const { side, align, className: anchorClass } = placements[placement];

  const level = React.useMemo<LevelValue>(
    () => ({
      openSub,
      setOpenSub,
      wait: (then, ms) => {
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(then, ms);
      },
      cancel: () => window.clearTimeout(timer.current),
    }),
    [openSub],
  );

  React.useLayoutEffect(() => {
    const menu = scope.current;
    const anchor = getOwner();
    if (!menu || !anchor) return;
    const current = ++run.current;
    if (!open) {
      if (!menu.matches(":popover-open")) return;
      const { transition: leave, ...to } = motionRole.reveal(side).exit;
      animate(menu, to, leave).then(() => {
        if (current === run.current && menu.matches(":popover-open")) menu.hidePopover();
      });
      return;
    }

    setAnchor(anchor, menu, `--menu-${id.replace(/[^\w-]/g, "")}`);
    show(menu);
    const placed = anchorSupported() ? sideOf(anchor, menu, side) : placeFallback(anchor, menu, side, align);
    growFrom(menu, anchor, placed);
    const reveal = motionRole.reveal(placed);
    const { transition: enter, ...to } = reveal.animate;
    if (reduce) {
      // Reduced motion: it fades in where it will rest.
      animate(menu, { x: 0, y: 0, scale: 1 }, enter).complete();
      animate(menu, { opacity: [0, 1] }, enter);
    } else {
      const from = reveal.initial as Record<string, unknown>;
      animate(menu, Object.fromEntries(Object.entries(to).map(([key, value]) => [key, [from[key] ?? value, value]])), enter);
    }

    const items = itemsOf(menu);
    const focus = getFocus();
    const target = focus === "first" ? items[0] : focus === "last" ? items.at(-1) : focus === "menu" ? menu : null;
    target?.focus({ preventScroll: true });
  }, [open, animate, scope, getOwner, getFocus, side, align, id, reduce]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const menu = event.currentTarget;
    if ((event.target as HTMLElement).closest("[role=menu]") !== menu) return;
    const items = itemsOf(menu);
    const at = items.indexOf(event.target as HTMLElement);
    const go = (i: number) => items[(i + items.length) % items.length]?.focus({ preventScroll: true });
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        go(at + 1);
        return;
      case "ArrowUp":
        event.preventDefault();
        go(at < 0 ? -1 : at - 1);
        return;
      case "Home":
        event.preventDefault();
        go(0);
        return;
      case "End":
        event.preventDefault();
        go(-1);
        return;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        onBack();
        return;
      case "ArrowLeft":
        if (placement !== "submenu") return;
        event.preventDefault();
        event.stopPropagation();
        onBack();
        return;
      case "Tab":
        // Tab closes every menu; focus returns to the trigger and Tab carries on from there.
        root.dismiss(true);
        return;
    }
    // Type-ahead: letters jump to the next item that starts with them.
    if (event.key.length === 1 && /\S/.test(event.key) && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const now = performance.now();
      const key = event.key.toLowerCase();
      typed.current = { text: now - typed.current.at > 500 ? key : typed.current.text + key, at: now };
      const order = [...items.slice(at + 1), ...items.slice(0, at + 1)];
      const starts = (el: HTMLElement, text: string) => (el.textContent ?? "").trim().toLowerCase().startsWith(text);
      const text = typed.current.text;
      (order.find((el) => starts(el, text)) ?? order.find((el) => starts(el, key)))?.focus({ preventScroll: true });
    }
  };

  return (
    <Level.Provider value={level}>
      <div
        ref={scope}
        id={id}
        role="menu"
        popover="manual"
        tabIndex={-1}
        aria-labelledby={labelledBy}
        onKeyDown={onKeyDown}
        onPointerEnter={() => {
          window.clearTimeout(timer.current);
          onArrive?.();
        }}
        onPointerLeave={(event) => {
          // Leaving clears the highlight, unless a submenu of this level is open.
          const menu = event.currentTarget;
          if (!openSub && menu.contains(document.activeElement) && document.activeElement !== menu) menu.focus({ preventScroll: true });
        }}
        className={cn(
          "hidden max-w-inspector min-w-48 flex-col overflow-visible rounded-card border-0 bg-surface-4 p-1.5 text-fg-default shadow-level-4 outline outline-1 -outline-offset-1 outline-line-subtle open:flex",
          anchorClass,
          className,
        )}
      >
        {children}
      </div>
    </Level.Provider>
  );
}

export type DropdownMenuContentProps = {
  children: React.ReactNode;
  /** The side it opens on; it flips when there's no room. */
  side?: "top" | "bottom";
  /** Which edge of the trigger it lines up with. */
  align?: "start" | "end";
  className?: string;
};

/** The menu itself. Clicking outside, Esc or Tab closes it; choosing an item closes it and returns focus to the trigger. */
export function DropdownMenuContent({ children, side = "bottom", align = "start", className }: DropdownMenuContentProps) {
  const root = use(Root, "DropdownMenuContent");
  const { open, contentId, getTrigger, getFocus, dismiss } = root;

  // Clicking anywhere outside the menu (its submenus included) or its trigger closes it; focus goes where the click went.
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (document.getElementById(contentId)?.contains(target) || getTrigger()?.contains(target)) return;
      dismiss(false);
    };
    // Without anchor positioning the menu can't follow its trigger, so a scroll closes it.
    const onScroll = () => dismiss(false);
    document.addEventListener("pointerdown", onPointerDown, true);
    if (!anchorSupported()) window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, [open, contentId, getTrigger, dismiss]);

  return (
    <Surface
      id={contentId}
      open={open}
      getOwner={getTrigger}
      getFocus={getFocus}
      placement={`${side}-${align}`}
      onBack={() => dismiss(true)}
      labelledBy={root.triggerId}
      className={className}
    >
      {children}
    </Surface>
  );
}

/* ---------- Items ---------- */

/**
 * An item's label, and the grey line under it: what it does, or why it can't be chosen.
 * The line is the item's description to screen readers, not part of its name, and stays
 * readable when the item is disabled.
 */
function useItemText(children: React.ReactNode, description: React.ReactNode | undefined) {
  const id = React.useId();
  const text = (
    <span className="flex min-w-0 flex-1 flex-col">
      <span id={`${id}-label`}>{children}</span>
      {description && (
        <span id={`${id}-description`} className="text-caption text-fg-secondary">
          {description}
        </span>
      )}
    </span>
  );
  const aria = description ? { "aria-labelledby": `${id}-label`, "aria-describedby": `${id}-description` } : {};
  // Two lines: the row reads from the top, and the icon, tick or dot lines up with the label.
  const row = description ? "items-start py-1.5" : undefined;
  return { text, aria, row };
}

const itemBase =
  "relative flex w-full shrink-0 cursor-default touch-row items-center gap-2 rounded-control px-2 text-left text-body-sm outline-none select-none";
/** The highlight is on at once, with no fade, so it keeps up with a fast hand. Pressing shows the pressed colour. */
const itemTone = {
  default: "text-fg-default focus:bg-lift-hover active:bg-lift-pressed aria-expanded:bg-lift-hover",
  danger: "text-fg-danger focus:bg-danger-subtle active:bg-danger-subtle-pressed",
  disabled: "text-fg-disabled",
};

type BaseProps = {
  role: "menuitem" | "menuitemcheckbox" | "menuitemradio";
  disabled?: boolean;
  danger?: boolean;
  checked?: boolean;
  /** Called on Enter, Space or a click; "Enter" lets ticks and radios close the menu. */
  onActivate: (how: "pointer" | "Enter" | "Space") => void;
  /** Called when the pointer moves onto it, so a submenu's item can open its submenu. */
  onPointerIntent?: () => void;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentProps<"button">, "role" | "children" | "className" | "disabled" | "onClick">;

/** What every item shares: reachable by the arrows even when disabled, highlighted under the pointer. */
function ItemBase({ role, disabled = false, danger = false, checked, onActivate, onPointerIntent, ref, className, children, ...props }: BaseProps) {
  const level = use(Level, "DropdownMenuItem");
  return (
    <button
      ref={ref}
      type="button"
      role={role}
      tabIndex={-1}
      data-menu-item=""
      aria-disabled={disabled || undefined}
      aria-checked={checked}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const el = event.currentTarget;
        if (document.activeElement !== el) el.focus({ preventScroll: true });
        if (onPointerIntent) return onPointerIntent();
        // Pointing at another item closes this level's open submenu, after a moment to cut across.
        if (level.openSub) level.wait(() => level.setOpenSub(null), timing.menuSubClose);
        else level.cancel();
      }}
      onClick={(event) => {
        // Keyboard clicks are handled on keydown, so Enter and Space can differ.
        if (event.detail === 0 || disabled) return;
        onActivate("pointer");
      }}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        if (!disabled) onActivate(event.key === "Enter" ? "Enter" : "Space");
      }}
      className={cn(itemBase, disabled ? itemTone.disabled : danger ? itemTone.danger : itemTone.default, className)}
      {...props}
    >
      {children}
    </button>
  );
}

/** An icon in a row: secondary, or the row's danger or disabled colour. */
function RowIcon({ icon, tone }: { icon: IconElement; tone: "default" | "danger" | "disabled" }) {
  return (
    <span className="flex h-5 shrink-0 items-center">
      <Icon icon={icon} className={tone === "danger" ? "text-fg-danger" : tone === "disabled" ? "text-fg-disabled" : "text-fg-secondary"} />
    </span>
  );
}

function Shortcut({ keys }: { keys: Keys }) {
  return (
    <span aria-hidden className="ml-auto flex h-5 items-center pl-4 text-fg-secondary">
      <Kbd keys={keys} />
    </span>
  );
}

export type DropdownMenuItemProps = {
  children: React.ReactNode;
  /** A Lucide icon before the label. */
  icon?: IconElement;
  /** The same action's keyboard shortcut, as for Kbd: ["mod", "E"]. It's shown; binding the keys is up to you. */
  shortcut?: Keys;
  /** "danger" for actions that destroy something. */
  variant?: "default" | "danger";
  /** Shown and reachable, but can't be chosen. */
  disabled?: boolean;
  /** A grey line under the label: what it does, or why it's disabled. */
  description?: React.ReactNode;
  /** Runs when it's chosen; the menu then closes. */
  onSelect?: () => void;
  className?: string;
};

export function DropdownMenuItem({ children, icon, shortcut, variant = "default", disabled = false, description, onSelect, className }: DropdownMenuItemProps) {
  const root = use(Root, "DropdownMenuItem");
  const tone = disabled ? "disabled" : variant;
  const { text, aria, row } = useItemText(children, description);
  return (
    <ItemBase
      role="menuitem"
      disabled={disabled}
      danger={variant === "danger"}
      onActivate={() => {
        onSelect?.();
        root.dismiss(true);
      }}
      className={cn(row, className)}
      {...aria}
    >
      {icon && <RowIcon icon={icon} tone={tone} />}
      {text}
      {shortcut && <Shortcut keys={shortcut} />}
    </ItemBase>
  );
}

/**
 * The tick of a chosen item, at the row's end, so labels start at the menu's edge like
 * every other item's. Its space is kept when it's off, so the menu's width doesn't change.
 */
function Indicator({ on }: { on: boolean }) {
  return (
    <span className={cn("flex h-5 w-4 shrink-0 items-center justify-center", !on && "invisible")}>
      <Icon icon={Check} />
    </span>
  );
}

export type DropdownMenuCheckboxItemProps = {
  children: React.ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  /** A grey line under the label: what it does, or why it's disabled. */
  description?: React.ReactNode;
  className?: string;
};

/** A tick. A click or Space changes it and leaves the menu open, so several can be set; Enter changes it and closes. */
export function DropdownMenuCheckboxItem({ children, checked, onCheckedChange, disabled = false, description, className }: DropdownMenuCheckboxItemProps) {
  const root = use(Root, "DropdownMenuCheckboxItem");
  const { text, aria, row } = useItemText(children, description);
  return (
    <ItemBase
      role="menuitemcheckbox"
      checked={checked}
      disabled={disabled}
      onActivate={(how) => {
        onCheckedChange(!checked);
        if (how === "Enter") root.dismiss(true);
      }}
      className={cn(row, className)}
      {...aria}
    >
      {text}
      <Indicator on={checked} />
    </ItemBase>
  );
}

export type DropdownMenuRadioGroupProps<V extends string> = {
  children: React.ReactNode;
  value: V;
  onValueChange: (value: V) => void;
  className?: string;
};

/** A choice of one. Put a DropdownMenuLabel first to name it. */
export function DropdownMenuRadioGroup<V extends string>({ children, value, onValueChange, className }: DropdownMenuRadioGroupProps<V>) {
  return (
    <Radio.Provider value={{ value, onValueChange: onValueChange as (value: string) => void }}>
      <DropdownMenuGroup className={className}>{children}</DropdownMenuGroup>
    </Radio.Provider>
  );
}

export type DropdownMenuRadioItemProps = {
  children: React.ReactNode;
  value: string;
  disabled?: boolean;
  /** A grey line under the label: what it does, or why it's disabled. */
  description?: React.ReactNode;
  className?: string;
};

/** One option of a radio group. Like a tick, a click or Space leaves the menu open; Enter closes it. */
export function DropdownMenuRadioItem({ children, value, disabled = false, description, className }: DropdownMenuRadioItemProps) {
  const root = use(Root, "DropdownMenuRadioItem");
  const group = use(Radio, "DropdownMenuRadioItem");
  const on = group.value === value;
  const { text, aria, row } = useItemText(children, description);
  return (
    <ItemBase
      role="menuitemradio"
      checked={on}
      disabled={disabled}
      onActivate={(how) => {
        group.onValueChange(value);
        if (how === "Enter") root.dismiss(true);
      }}
      className={cn(row, className)}
      {...aria}
    >
      {text}
      <Indicator on={on} />
    </ItemBase>
  );
}

/* ---------- Structure: groups, labels, separators ---------- */

/** Holds related items. A DropdownMenuLabel inside it names it for screen readers. */
export function DropdownMenuGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const labelId = React.useId();
  const [labelled, setLabelled] = React.useState(false);
  return (
    <Group.Provider value={{ labelId, setLabelled }}>
      <div role="group" aria-labelledby={labelled ? labelId : undefined} className={cn("flex flex-col", className)}>
        {children}
      </div>
    </Group.Provider>
  );
}

/** Names the items after it, in secondary text (tertiary falls below 4.5:1 on surface 4). */
export function DropdownMenuLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  const group = React.useContext(Group);
  const setLabelled = group?.setLabelled;
  React.useEffect(() => {
    setLabelled?.(true);
    return () => setLabelled?.(false);
  }, [setLabelled]);
  return (
    <div id={group?.labelId} className={cn("px-2 pt-1.5 pb-0.5 text-label-sm text-fg-secondary", className)}>
      {children}
    </div>
  );
}

/** A hairline between groups, running to the menu's edges. */
export function DropdownMenuSeparator({ className }: { className?: string }) {
  return <div role="separator" className={cn("-mx-1.5 my-1.5 shrink-0 border-t border-line-subtle", className)} />;
}

/* ---------- Submenus ---------- */

/** Holds a DropdownMenuSubTrigger and its DropdownMenuSubContent. */
export function DropdownMenuSub({ children }: { children: React.ReactNode }) {
  const level = use(Level, "DropdownMenuSub");
  const id = React.useId();
  const trigger = React.useRef<HTMLElement | null>(null);
  const focus = React.useRef<Focus>(null);
  const open = level.openSub === id;
  const value = React.useMemo<SubValue>(() => ({ id, open }), [id, open]);
  const handles = React.useMemo<SubHandles>(
    () => ({
      setTrigger: (el) => {
        trigger.current = el;
      },
      getTrigger: () => trigger.current,
      setFocus: (next) => {
        focus.current = next;
      },
      getFocus: () => focus.current,
    }),
    [],
  );
  return (
    <Sub.Provider value={value}>
      <SubRefs.Provider value={handles}>{children}</SubRefs.Provider>
    </Sub.Provider>
  );
}

export type DropdownMenuSubTriggerProps = {
  children: React.ReactNode;
  icon?: IconElement;
  disabled?: boolean;
  className?: string;
};

/** The item that opens a submenu: after a moment of pointing, on a click, or with → (Enter and Space too). */
export function DropdownMenuSubTrigger({ children, icon, disabled = false, className }: DropdownMenuSubTriggerProps) {
  const level = use(Level, "DropdownMenuSubTrigger");
  const sub = use(Sub, "DropdownMenuSubTrigger");
  const handles = use(SubRefs, "DropdownMenuSubTrigger");
  const openSub = (focus: Focus) => {
    level.cancel();
    handles.setFocus(focus);
    level.setOpenSub(sub.id);
  };
  return (
    <ItemBase
      role="menuitem"
      disabled={disabled}
      aria-haspopup="menu"
      aria-expanded={sub.open}
      aria-controls={`${sub.id}-menu`}
      ref={(el: HTMLButtonElement | null) => handles.setTrigger(el)}
      onPointerIntent={() => {
        if (sub.open || disabled) return level.cancel();
        level.wait(() => openSub(null), timing.menuSubOpen);
      }}
      onActivate={(how) => openSub(how === "pointer" ? null : "first")}
      onKeyDownCapture={(event) => {
        if (event.key !== "ArrowRight" || disabled) return;
        event.preventDefault();
        openSub("first");
      }}
      className={className}
    >
      {icon && <RowIcon icon={icon} tone={disabled ? "disabled" : "default"} />}
      <span className="flex-1">{children}</span>
      <Icon icon={ChevronRight} directional className={disabled ? "text-fg-disabled" : "text-fg-secondary"} />
    </ItemBase>
  );
}

/** The submenu. Beside its item, its first item level with it; Esc or ← closes it and returns to that item. */
export function DropdownMenuSubContent({ children, className }: { children: React.ReactNode; className?: string }) {
  const level = use(Level, "DropdownMenuSubContent");
  const sub = use(Sub, "DropdownMenuSubContent");
  const handles = use(SubRefs, "DropdownMenuSubContent");
  return (
    <Surface
      id={`${sub.id}-menu`}
      open={sub.open}
      getOwner={handles.getTrigger}
      getFocus={handles.getFocus}
      placement="submenu"
      onBack={() => {
        handles.getTrigger()?.focus({ preventScroll: true });
        level.setOpenSub(null);
      }}
      onArrive={level.cancel}
      className={className}
    >
      {children}
    </Surface>
  );
}
