// morph-ds dropdown-menu d213d11c. Its guide is dropdown-menu.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { Menu } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import { animate, useReducedMotionConfig } from "motion/react";

import { lengthOf, sideOf } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import { motionRole, timing, type Side } from "@/lib/motion";
import { useTopModal } from "@/lib/overlays";
import { Icon, type IconElement } from "@/components/ui/icon";
import { Kbd, type KeyName } from "@/components/ui/kbd";

/*
 * Base UI's Menu does the behaviour: focus, the arrow keys and type-ahead, submenus that
 * open on pointing and forgive a diagonal, placement with flipping, and the roles screen
 * readers need. This file is the system's part: its API, its look, and its motion, which
 * Motion plays on the reveal role while Base UI waits for it to finish.
 */

type Keys = readonly (KeyName | (string & {}))[];

/** A level of the menu (the menu itself, or a submenu): whether it's open, and how to end its closing. */
type LevelValue = {
  open: boolean;
  actions: React.RefObject<Menu.Root.Actions | null>;
};
const Root = React.createContext<(LevelValue & { close: () => void }) | null>(null);
const Sub = React.createContext<
  | (LevelValue & {
      setTrigger: (el: HTMLElement | null) => void;
      getTrigger: () => HTMLElement | null;
    })
  | null
>(null);
/** Set inside a group, so a label knows it can name one. */
const InGroup = React.createContext(false);
/** A radio group's value, so each option knows whether it's the chosen one. */
const RadioValue = React.createContext<string | null>(null);
/**
 * Set by DropdownMenuPreview: every part draws itself still, as plain elements with the
 * same look and roles and without Base UI, which only draws a menu in a live page.
 */
const Still = React.createContext(false);

const use = <T,>(context: React.Context<T | null>, part: string) => {
  const value = React.useContext(context);
  if (!value) throw new Error(`${part} must be inside a <DropdownMenu>`);
  return value;
};

/**
 * Closing waits for the exit animation: Base UI keeps a closing level on screen until
 * Surface calls unmount, so the reveal fade plays every time, whatever closed it.
 */
const holdForExit = (open: boolean, details: Menu.Root.ChangeEventDetails) => {
  if (!open) details.preventUnmountOnClose();
};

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
 * variant="danger". It opens below its trigger, lined up with its start edge, and grows
 * out of the trigger on the reveal role. The page stays usable: clicking outside closes
 * it, and the click lands where it was aimed.
 */
export function DropdownMenu({ children, open: controlled, defaultOpen = false, onOpenChange }: DropdownMenuProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = controlled ?? uncontrolled;
  const actions = React.useRef<Menu.Root.Actions | null>(null);
  const setOpen = React.useCallback(
    (next: boolean) => {
      setUncontrolled(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );
  const value = React.useMemo(() => ({ open, actions, close: () => actions.current?.close() }), [open]);
  return (
    <Menu.Root
      open={open}
      modal={false}
      actionsRef={actions}
      onOpenChange={(next, details) => {
        holdForExit(next, details);
        setOpen(next);
      }}
    >
      <Root.Provider value={value}>{children}</Root.Provider>
    </Menu.Root>
  );
}

/** Wraps the one Button that opens the menu, like Tooltip. Enter, Space or ↓ open it on the first item, ↑ on the last. */
export function DropdownMenuTrigger({ children }: { children: React.ReactElement }) {
  return <Menu.Trigger render={children} />;
}

/* ---------- The surface every level shares: its look and its motion ---------- */

const surface =
  "flex max-w-inspector min-w-48 flex-col rounded-card bg-surface-4 p-1.5 text-fg-default shadow-level-4 outline outline-1 -outline-offset-1 outline-line-subtle";

/** A level drawn still, in the page's flow: the menu's look, held open. */
function StillSurface({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div role="menu" className={cn(surface, className)}>
      {children}
    </div>
  );
}

/** The menu held open and still, its parts drawn without Base UI. Only for docs and tests; product UI uses DropdownMenu. */
export function DropdownMenuPreview({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Still.Provider value>
      <StillSurface className={className}>{children}</StillSurface>
    </Still.Provider>
  );
}

type SurfaceProps = LevelValue & {
  side: Side;
  align: "start" | "end";
  submenu?: boolean;
  className?: string;
  children: React.ReactNode;
};

/**
 * One level of the menu: bg-surface-4, a hairline, shadow-level-4 and rounded-card, with
 * a 6px inset around its rounded-control items. It opens on the reveal role from the side
 * it lands on, even after a flip, growing from its trigger, and closes with the reveal fade.
 * Inside an open sheet it renders into the sheet's layer, so it counts as part of the sheet.
 */
function Surface({ open, actions, side, align, submenu = false, className, children }: SurfaceProps) {
  // Base UI mounts the popup a moment after this renders (its portal comes first), so the
  // motion follows the element itself, not this component.
  const [popup, setPopup] = React.useState<HTMLDivElement | null>(null);
  const reduce = useReducedMotionConfig();
  const run = React.useRef(0);
  const sub = React.useContext(Sub);
  const modal = useTopModal();

  React.useLayoutEffect(() => {
    if (!popup) return;
    const current = ++run.current;
    if (!open) {
      const { transition: leave, ...to } = motionRole.reveal(sideOf(popup, "bottom")).exit;
      animate(popup, to, leave).then(() => {
        if (current === run.current) actions.current?.unmount();
      });
      return;
    }
    // Base UI keeps the popup hidden until it's placed; the entrance waits for that, so it
    // knows the side it landed on.
    popup.style.opacity = "0";
    let frame = requestAnimationFrame(function start() {
      const positioner = popup.parentElement;
      if (positioner && getComputedStyle(positioner).opacity === "0") {
        frame = requestAnimationFrame(start);
        return;
      }
      const reveal = motionRole.reveal(sideOf(popup, "bottom"));
      const { transition: enter, ...to } = reveal.animate;
      if (reduce) {
        // Reduced motion: it fades in where it will rest.
        animate(popup, { x: 0, y: 0, scale: 1 }, enter).complete();
        animate(popup, { opacity: [0, 1] }, enter);
      } else {
        const from = reveal.initial as Record<string, unknown>;
        animate(popup, Object.fromEntries(Object.entries(to).map(([key, value]) => [key, [from[key] ?? value, value]])), enter);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [open, popup, actions, reduce]);

  // A submenu rises by its menu's inset, so its first item sits level with the item that
  // opened it, and stands --submenu-gap clear of the menu.
  const inset = () => {
    const menu = sub?.getTrigger()?.closest<HTMLElement>("[role=menu]");
    return menu ? parseFloat(getComputedStyle(menu).paddingTop) : 0;
  };

  return (
    <Menu.Portal container={modal?.element}>
      <Menu.Positioner
        side={submenu ? "inline-end" : side}
        align={align}
        sideOffset={submenu ? () => inset() + lengthOf("--submenu-gap") : () => lengthOf("--anchor-gap")}
        alignOffset={submenu ? () => -inset() : 0}
        className="z-popover outline-none"
      >
        <Menu.Popup
          ref={setPopup}
          // The entrance grows from the trigger's middle, on the side the menu landed.
          style={{ transformOrigin: "var(--transform-origin)" }}
          className={cn(surface, className)}
        >
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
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
  const { open, actions } = use(Root, "DropdownMenuContent");
  return (
    <Surface open={open} actions={actions} side={side} align={align} className={className}>
      {children}
    </Surface>
  );
}

/* ---------- Items ---------- */

/**
 * An item's label, and the line in secondary text under it: what it does, or why it can't be chosen.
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
  const aria = description
    ? {
        "aria-labelledby": `${id}-label`,
        "aria-describedby": `${id}-description`,
      }
    : {};
  // Two lines: the row reads from the top, and the icon, tick or dot lines up with the label.
  const row = description ? "items-start py-1.5" : undefined;
  // Type-ahead matches the label, not the line under it.
  const label = typeof children === "string" ? children : undefined;
  return { text, aria, row, label };
}

const itemBase =
  "relative flex w-full shrink-0 cursor-default touch-row items-center gap-2 rounded-control px-2 text-left text-body-sm outline-none select-none";
/**
 * The highlight is on at once, with no fade, so it keeps up with a fast hand. Pressing shows the
 * pressed colour: an item being pressed is highlighted too, so the press is also written for a
 * highlighted item, which is more specific and wins over the highlight.
 */
const itemTone = {
  default: "text-fg-default data-highlighted:bg-lift-hover active:bg-lift-pressed data-highlighted:active:bg-lift-pressed data-popup-open:bg-lift-hover",
  danger: "text-fg-danger data-highlighted:bg-danger-subtle active:bg-danger-subtle-pressed data-highlighted:active:bg-danger-subtle-pressed",
  disabled: "text-fg-disabled",
};
const toneOf = (disabled: boolean, danger = false) => (disabled ? itemTone.disabled : danger ? itemTone.danger : itemTone.default);

/**
 * Ticks and radios: a click or Space changes them and leaves the menu open, so several
 * can be set; Enter changes them and closes it. Base UI leaves them open either way, so
 * this notes the key that did it.
 */
function useEnterCloses() {
  const root = React.useContext(Root);
  const enter = React.useRef(false);
  return {
    onKeyDown: (event: React.KeyboardEvent) => {
      enter.current = event.key === "Enter";
    },
    onPointerDown: () => {
      enter.current = false;
    },
    afterChange: () => {
      if (enter.current) root?.close();
      enter.current = false;
    },
  };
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
  /** A line in secondary text under the label: what it does, or why it's disabled. */
  description?: React.ReactNode;
  /** Runs when it's chosen; the menu then closes. */
  onSelect?: () => void;
  /** Makes it a link to this address, for an item that goes somewhere rather than does something. */
  href?: string;
  /** Where a link opens: "_blank" for a new tab. */
  target?: React.HTMLAttributeAnchorTarget;
  className?: string;
};

export function DropdownMenuItem({
  children,
  icon,
  shortcut,
  variant = "default",
  disabled = false,
  description,
  onSelect,
  href,
  target,
  className,
}: DropdownMenuItemProps) {
  const tone = disabled ? "disabled" : variant;
  const { text, aria, row, label } = useItemText(children, description);
  const classes = cn(itemBase, toneOf(disabled, variant === "danger"), row, className);
  const content = (
    <>
      {icon && <RowIcon icon={icon} tone={tone} />}
      {text}
      {shortcut && <Shortcut keys={shortcut} />}
    </>
  );
  if (React.useContext(Still))
    return (
      <StillItem role="menuitem" disabled={disabled} className={classes} aria={aria}>
        {content}
      </StillItem>
    );
  // A real link, so it can be opened in a new tab or copied; it closes the menu like any item.
  // Base UI's link can't be disabled, so a disabled one is drawn as a plain item.
  if (href && !disabled)
    return (
      <Menu.LinkItem href={href} target={target} closeOnClick label={label} onClick={() => onSelect?.()} className={classes} {...aria}>
        {content}
      </Menu.LinkItem>
    );
  return (
    <Menu.Item disabled={disabled} label={label} onClick={() => onSelect?.()} className={classes} {...aria}>
      {content}
    </Menu.Item>
  );
}

/** An item drawn still: its role, state and look, for DropdownMenuPreview. */
function StillItem({
  role,
  checked,
  disabled,
  className,
  aria,
  children,
}: {
  role: string;
  checked?: boolean;
  disabled: boolean;
  className: string;
  aria: object;
  children: React.ReactNode;
}) {
  return (
    <div
      role={role}
      aria-checked={checked}
      aria-disabled={disabled || undefined}
      data-disabled={disabled ? "" : undefined}
      data-menu-item=""
      className={className}
      {...aria}
    >
      {children}
    </div>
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
  /** Whether it's ticked: the menu shows your state; it doesn't keep its own. */
  checked: boolean;
  /** Runs with the new state when it's chosen. */
  onCheckedChange: (checked: boolean) => void;
  /** Shown and reachable, but can't be changed. */
  disabled?: boolean;
  /** A line in secondary text under the label: what it does, or why it's disabled. */
  description?: React.ReactNode;
  className?: string;
};

/** A tick. A click or Space changes it and leaves the menu open, so several can be set; Enter changes it and closes. */
export function DropdownMenuCheckboxItem({ children, checked, onCheckedChange, disabled = false, description, className }: DropdownMenuCheckboxItemProps) {
  const { text, aria, row, label } = useItemText(children, description);
  const { afterChange, ...keys } = useEnterCloses();
  if (React.useContext(Still))
    return (
      <StillItem role="menuitemcheckbox" checked={checked} disabled={disabled} className={cn(itemBase, toneOf(disabled), row, className)} aria={aria}>
        {text}
        <Indicator on={checked} />
      </StillItem>
    );
  return (
    <Menu.CheckboxItem
      checked={checked}
      onCheckedChange={(next) => {
        onCheckedChange(next);
        afterChange();
      }}
      disabled={disabled}
      label={label}
      {...keys}
      className={cn(itemBase, toneOf(disabled), row, className)}
      {...aria}
    >
      {text}
      <Indicator on={checked} />
    </Menu.CheckboxItem>
  );
}

export type DropdownMenuRadioGroupProps<V extends string> = {
  children: React.ReactNode;
  /** The chosen option's value: the menu shows your state; it doesn't keep its own. */
  value: V;
  /** Runs with an option's value when it's chosen. */
  onValueChange: (value: V) => void;
  className?: string;
};

/** A choice of one. Put a DropdownMenuLabel first to name it. */
export function DropdownMenuRadioGroup<V extends string>({ children, value, onValueChange, className }: DropdownMenuRadioGroupProps<V>) {
  return (
    <InGroup.Provider value>
      <RadioValue.Provider value={value}>
        {React.useContext(Still) ? (
          <div role="group" className={cn("flex flex-col", className)}>
            {children}
          </div>
        ) : (
          <Menu.RadioGroup value={value} onValueChange={(next: V) => onValueChange(next)} className={cn("flex flex-col", className)}>
            {children}
          </Menu.RadioGroup>
        )}
      </RadioValue.Provider>
    </InGroup.Provider>
  );
}

export type DropdownMenuRadioItemProps = {
  children: React.ReactNode;
  /** What onValueChange gets when this option is chosen. */
  value: string;
  /** Shown and reachable, but can't be chosen. */
  disabled?: boolean;
  /** A line in secondary text under the label: what it does, or why it's disabled. */
  description?: React.ReactNode;
  className?: string;
};

/** One option of a radio group. Like a tick, a click or Space leaves the menu open; Enter closes it. */
export function DropdownMenuRadioItem({ children, value, disabled = false, description, className }: DropdownMenuRadioItemProps) {
  const { text, aria, row, label } = useItemText(children, description);
  const { afterChange, ...keys } = useEnterCloses();
  const chosen = React.useContext(RadioValue);
  if (React.useContext(Still))
    return (
      <StillItem role="menuitemradio" checked={chosen === value} disabled={disabled} className={cn(itemBase, toneOf(disabled), row, className)} aria={aria}>
        {text}
        <Indicator on={chosen === value} />
      </StillItem>
    );
  return (
    <Menu.RadioItem
      value={value}
      disabled={disabled}
      label={label}
      onClick={afterChange}
      {...keys}
      className={cn(itemBase, toneOf(disabled), row, className)}
      {...aria}
    >
      {text}
      <Indicator on={chosen === value} />
    </Menu.RadioItem>
  );
}

/* ---------- Structure: groups, labels, separators ---------- */

/** Holds related items. A DropdownMenuLabel inside it names it for screen readers. */
export function DropdownMenuGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <InGroup.Provider value>
      {React.useContext(Still) ? (
        <div role="group" className={cn("flex flex-col", className)}>
          {children}
        </div>
      ) : (
        <Menu.Group className={cn("flex flex-col", className)}>{children}</Menu.Group>
      )}
    </InGroup.Provider>
  );
}

/** Names the items after it, in secondary text (tertiary falls below 4.5:1 on surface 4). */
export function DropdownMenuLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  const still = React.useContext(Still);
  const grouped = React.useContext(InGroup) && !still;
  const classes = cn("px-2 pt-1.5 pb-0.5 text-label-sm text-fg-secondary", className);
  // Inside a group it names it; on its own it's a heading line.
  return grouped ? <Menu.GroupLabel className={classes}>{children}</Menu.GroupLabel> : <div className={classes}>{children}</div>;
}

/** A hairline between groups, running to the menu's edges. */
export function DropdownMenuSeparator({ className }: { className?: string }) {
  const classes = cn("-mx-1.5 my-1.5 shrink-0 border-t border-line-subtle", className);
  return React.useContext(Still) ? <div role="separator" className={classes} /> : <Menu.Separator className={classes} />;
}

/* ---------- Submenus ---------- */

/** Holds a DropdownMenuSubTrigger and its DropdownMenuSubContent. */
export function DropdownMenuSub({ children }: { children: React.ReactNode }) {
  return React.useContext(Still) ? <Sub.Provider value={stillSub}>{children}</Sub.Provider> : <LiveSub>{children}</LiveSub>;
}

/** A submenu in DropdownMenuPreview: open. */
const stillSub = { open: true, actions: { current: null }, setTrigger: () => {}, getTrigger: () => null };

function LiveSub({ children }: { children: React.ReactNode }) {
  const root = use(Root, "DropdownMenuSub");
  const [open, setOpen] = React.useState(false);
  const actions = React.useRef<Menu.Root.Actions | null>(null);
  const trigger = React.useRef<HTMLElement | null>(null);
  // A menu that closes forgets its open submenu, so it doesn't reopen with it next time.
  const [wasOpen, setWasOpen] = React.useState(root.open);
  if (wasOpen !== root.open) {
    setWasOpen(root.open);
    if (!root.open) setOpen(false);
  }
  const value = React.useMemo(
    () => ({
      open,
      actions,
      setTrigger: (el: HTMLElement | null) => {
        trigger.current = el;
      },
      getTrigger: () => trigger.current,
    }),
    [open],
  );
  return (
    <Menu.SubmenuRoot
      open={open}
      actionsRef={actions}
      onOpenChange={(next, details) => {
        holdForExit(next, details);
        setOpen(next);
      }}
    >
      <Sub.Provider value={value}>{children}</Sub.Provider>
    </Menu.SubmenuRoot>
  );
}

export type DropdownMenuSubTriggerProps = {
  children: React.ReactNode;
  /** A Lucide icon before the label. */
  icon?: IconElement;
  /** Shown and reachable, but the submenu can't be opened. */
  disabled?: boolean;
  className?: string;
};

/** The item that opens a submenu: after a moment of pointing, on a click, or with → (Enter and Space too). */
export function DropdownMenuSubTrigger({ children, icon, disabled = false, className }: DropdownMenuSubTriggerProps) {
  const sub = use(Sub, "DropdownMenuSubTrigger");
  const classes = cn(itemBase, toneOf(disabled), className);
  const content = (
    <>
      {icon && <RowIcon icon={icon} tone={disabled ? "disabled" : "default"} />}
      <span className="flex-1">{children}</span>
      <Icon icon={ChevronRight} directional className={disabled ? "text-fg-disabled" : "text-fg-secondary"} />
    </>
  );
  if (React.useContext(Still))
    return (
      <div role="menuitem" aria-haspopup="menu" aria-expanded data-popup-open="" data-menu-item="" className={classes}>
        {content}
      </div>
    );
  return (
    <Menu.SubmenuTrigger
      ref={(el: HTMLElement | null) => sub.setTrigger(el)}
      disabled={disabled}
      delay={timing.menuSubOpen}
      closeDelay={timing.menuSubClose}
      className={classes}
    >
      {content}
    </Menu.SubmenuTrigger>
  );
}

/** The submenu. Beside its item, its first item level with it; Esc or ← closes it and returns to that item. */
export function DropdownMenuSubContent({ children, className }: { children: React.ReactNode; className?: string }) {
  const { open, actions } = use(Sub, "DropdownMenuSubContent");
  if (React.useContext(Still)) return <StillSurface className={className}>{children}</StillSurface>;
  return (
    <Surface open={open} actions={actions} side="right" align="start" submenu className={className}>
      {children}
    </Surface>
  );
}
