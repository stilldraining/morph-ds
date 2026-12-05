// morph-ds button 28ec7987. Its guide is button.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { LoaderCircle } from "lucide-react";
import { motion, useReducedMotionConfig } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole, timing } from "@/lib/motion";
import { Icon, type IconElement, type IconSize } from "@/components/ui/icon";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

/** Each size is a control height, so a button lines up with the inputs beside it. xs is for toolbars and dense rows. */
const sizes: Record<ButtonSize, { box: string; square: string; text: string; gap: string; icon: IconSize }> = {
  xs: { box: "h-control-xs px-2", square: "w-control-xs px-0", text: "text-label-md", gap: "gap-1", icon: "sm" },
  sm: { box: "h-control-sm px-3", square: "w-control-sm px-0", text: "text-label-md", gap: "gap-1.5", icon: "sm" },
  md: { box: "h-control-md px-4", square: "w-control-md px-0", text: "text-label-md", gap: "gap-2", icon: "md" },
  lg: { box: "h-control-lg px-5", square: "w-control-lg px-0", text: "text-label-lg", gap: "gap-2", icon: "lg" },
};

/*
 * Colours by state. The class list is picked from the button's state in code rather
 * than with disabled: and aria-pressed: variants, because Tailwind orders hover: after
 * disabled:, which would let a disabled button still react to the pointer.
 */
const rest: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-brand text-fg-on-brand",
  secondary: "border-line-default bg-lift text-fg-default",
  ghost: "border-transparent bg-transparent text-fg-default",
  danger: "border-transparent bg-danger text-fg-on-danger",
};
const interactive: Record<ButtonVariant, string> = {
  primary: "hover:bg-brand-hover active:bg-brand-pressed",
  secondary: "hover:bg-lift-hover active:bg-lift-pressed",
  ghost: "hover:bg-lift-hover active:bg-lift-pressed",
  danger: "hover:bg-danger-hover active:bg-danger-pressed",
};
/*
 * Open: a menu's trigger keeps its pressed fill while the menu shows, hovered or not. Only a
 * menu's (aria-haspopup); a disclosure such as the Sidebar toggle uses aria-expanded too
 * but stays at rest.
 */
const openLook: Record<ButtonVariant, string> = {
  primary: "bg-brand-pressed hover:bg-brand-pressed",
  secondary: "bg-lift-pressed hover:bg-lift-pressed",
  ghost: "bg-lift-pressed hover:bg-lift-pressed",
  danger: "bg-danger-pressed hover:bg-danger-pressed",
};
/** A toggle that is on: secondary and ghost only. */
const onLook = "bg-brand-subtle text-fg-on-brand-subtle";
const selectedInteractive = "hover:bg-brand-subtle-hover active:bg-brand-subtle-pressed";
const selectedOpen = "bg-brand-subtle-pressed hover:bg-brand-subtle-pressed";
/*
 * A ghost button's icons rest in the dim grey and turn white with the hover, press and open
 * fills, so a row of ghost icons stays quiet until one is pointed at. Its text stays white.
 * On, open or disabled, the icon takes the button's own colour.
 */
const quietIcon = "text-fg-tertiary transition-state group-hover:text-fg-default group-active:text-fg-default";
/*
 * Disabled inside a ButtonGroup: the part keeps the group's fill and edge, so the group stays
 * one shape, and only its label dims. Ghost never joins a group.
 */
const groupedDisabledLook: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-brand text-fg-on-brand-disabled",
  secondary: "border-line-default bg-lift text-fg-disabled",
  ghost: "border-transparent bg-transparent text-fg-disabled",
  danger: "border-transparent bg-danger text-fg-on-danger-disabled",
};
const disabledLook: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-disabled text-fg-disabled",
  secondary: "border-line-disabled bg-disabled text-fg-disabled",
  ghost: "border-transparent bg-transparent text-fg-disabled",
  danger: "border-transparent bg-disabled text-fg-disabled",
};

/**
 * Set by ButtonGroup: a joined part presses with colour only, since shrinking would pull it
 * away from its neighbour and open a gap at the join.
 */
export const ButtonGroupContext = React.createContext(false);

/**
 * Loading shows a spinner only once the wait passes 150ms, then keeps it at least
 * 400ms, so quick actions never flash. A button that mounts already loading shows it
 * at once.
 */
function useVisibleBusy(loading: boolean) {
  const [shown, setShown] = React.useState(loading);
  const shownAt = React.useRef(0);
  React.useEffect(() => {
    if (loading) {
      if (shown) return;
      const timer = setTimeout(() => {
        shownAt.current = performance.now();
        setShown(true);
      }, timing.spinnerWait);
      return () => clearTimeout(timer);
    }
    if (!shown) return;
    const timer = setTimeout(() => setShown(false), Math.max(0, timing.spinnerHold - (performance.now() - shownAt.current)));
    return () => clearTimeout(timer);
  }, [loading, shown]);
  return shown;
}

type CommonProps = {
  /** How loud it is: secondary (the default) for most actions, primary for the one main action, ghost for quiet ones, danger for what destroys. */
  variant?: ButtonVariant;
  /** The control height: xs 28 for toolbars, sm 32, md 40, lg 48. */
  size?: ButtonSize;
  /** An icon before the label: what the action is. */
  icon?: IconElement;
  /**
   * An icon after the label: where it goes.
   * @example <ArrowRight />
   */
  iconEnd?: IconElement;
  /** Flip the icons in right-to-left languages, for arrows and chevrons. */
  directional?: boolean;
  /** Busy: keeps its width, shows a spinner, ignores clicks. */
  loading?: boolean;
  /** Fill the width of the container, for stacked actions on small screens. */
  fullWidth?: boolean;
  /**
   * The other labels it can show. It keeps the width of the widest, so nothing beside it
   * moves when its label changes.
   * @example ["Follow", "Following"]
   */
  reserve?: readonly string[];
  className?: string;
};

/**
 * A toggle is secondary or ghost: pressed on a primary or danger button is a type error
 * rather than a silent no-op. Keyed on pressed, not on variant, so a button that isn't a
 * toggle takes any variant, computed ones included (variant={item.variant}). selected is
 * the same look for a menu's button, and the same rule holds.
 */
type Toggle =
  | { pressed?: undefined; onPressedChange?: undefined; selected?: undefined }
  | {
      /** Makes it a toggle (secondary and ghost only). On, it takes the brand tint. */
      pressed: boolean;
      /** Called with the new value when a toggle is pressed. */
      onPressedChange?: (pressed: boolean) => void;
      selected?: undefined;
      variant?: "secondary" | "ghost";
    }
  | {
      pressed?: undefined;
      onPressedChange?: undefined;
      /**
       * A menu's button with something switched on in its menu (a filter, a setting) takes
       * the toggle's on look. Secondary and ghost only.
       */
      selected: boolean;
      variant?: "secondary" | "ghost";
    };

/**
 * Text, or an icon with a label for screen readers. label is for an icon-only button; a
 * button with text is named by its text (aria-label overrides it, for a glyph like "M").
 */
type Content =
  | { children: React.ReactNode; label?: never }
  | {
      children?: never;
      /** The name read out, for an icon-only button. Required when there's no text. */
      label: string;
      icon: IconElement;
    };

// Motion redefines these handlers, so the native ones are left out.
type MotionConflicts = "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration" | "onDrag" | "onDragStart" | "onDragEnd" | "style";

type AsButton = CommonProps & Toggle & Content & Omit<React.ComponentProps<"button">, keyof CommonProps | "children" | MotionConflicts> & { href?: undefined };
type AsLink = CommonProps &
  Toggle &
  Content &
  Omit<React.ComponentProps<"a">, keyof CommonProps | "children" | MotionConflicts> & {
    /** Renders a link that looks like a button, so navigation stays a real link. */
    href: string;
    /** Can't be used: no hover, press or motion. Wins over every other state. */
    disabled?: boolean;
  };

export type ButtonProps = AsButton | AsLink;

/** The button's own props, which are not passed on to the element. */
const own = [
  "variant",
  "size",
  "icon",
  "iconEnd",
  "directional",
  "loading",
  "pressed",
  "onPressedChange",
  "selected",
  "fullWidth",
  "reserve",
  "className",
  "children",
  "label",
  "disabled",
] as const;

/**
 * Text as wide as the widest of its labels: every label sits in one grid cell and only the
 * current one shows, so a control never changes size when its label changes.
 */
function Reserved({ text, reserve }: { text: string; reserve: readonly string[] }) {
  const all = [text, ...reserve.filter((value) => value !== text)];
  return (
    <span className="inline-grid">
      {all.map((value) => (
        <span key={value} aria-hidden={value !== text || undefined} className={cn("col-start-1 row-start-1 text-center", value !== text && "invisible")}>
          {value}
        </span>
      ))}
    </span>
  );
}
function elementProps<P extends object>(props: P): Omit<P, (typeof own)[number]> {
  const out = { ...props } as Record<string, unknown>;
  for (const key of own) delete out[key];
  return out as Omit<P, (typeof own)[number]>;
}

/**
 * The button. Defaults to secondary, so primary is always a deliberate choice; one
 * primary per view. Never submits a form by accident: pass type="submit" to submit.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "secondary",
    size = "md",
    icon,
    iconEnd,
    directional = false,
    loading = false,
    pressed,
    onPressedChange,
    selected,
    fullWidth = false,
    reserve,
    className,
    children,
    label,
    disabled = false,
  } = props;

  const busy = useVisibleBusy(loading);
  const grouped = React.useContext(ButtonGroupContext);
  const s = sizes[size];
  const iconOnly = children === undefined || children === null;
  const quietVariant = variant === "secondary" || variant === "ghost";
  const isToggle = pressed !== undefined && quietVariant;
  // On: a toggle that is pressed, or a menu's button with something switched on in its menu.
  const on = (isToggle && pressed) || (quietVariant && selected === true);
  const live = !disabled && !loading;
  // A menu's trigger gets these from DropdownMenuTrigger.
  const aria = props as { "aria-haspopup"?: unknown; "aria-expanded"?: unknown };
  const menuOpen = Boolean(aria["aria-haspopup"]) && (aria["aria-expanded"] === true || aria["aria-expanded"] === "true");
  const iconTone = variant === "ghost" && !disabled && !on && !menuOpen ? quietIcon : undefined;
  const text = reserve?.length ? React.Children.map(children, (child) => (typeof child === "string" ? <Reserved text={child} reserve={reserve} /> : child)) : children;

  const classes = cn(
    "group relative inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-control border select-none transition-state focus-ring touch-target",
    s.box,
    s.text,
    iconOnly && s.square,
    fullWidth && "w-full",
    disabled ? cn((grouped ? groupedDisabledLook : disabledLook)[variant], "cursor-not-allowed") : cn(rest[variant], on && onLook, on && variant === "secondary" && "border-line-brand"),
    live && (on ? selectedInteractive : interactive[variant]),
    // Open, an on button keeps its tint, pressed.
    live && menuOpen && (on ? selectedOpen : openLook[variant]),
    loading && "cursor-progress",
    className,
  );

  const inner = (
    <>
      <motion.span className={cn("inline-flex items-center", s.gap)} initial={false} animate={{ opacity: busy ? 0 : 1 }} transition={motionRole.fade}>
        {iconOnly ? (
          icon && <Icon icon={icon} size={s.icon} directional={directional} className={iconTone} />
        ) : (
          <>
            {icon && <Icon icon={icon} directional={directional} className={iconTone} />}
            {text}
            {iconEnd && <Icon icon={iconEnd} directional={directional} className={iconTone} />}
          </>
        )}
      </motion.span>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 grid place-items-center"
        initial={false}
        animate={{ opacity: busy ? 1 : 0 }}
        transition={motionRole.fade}
      >
        <Icon icon={LoaderCircle} className={busy ? "animate-spin" : undefined} />
      </motion.span>
    </>
  );

  // Under reduced motion a press changes colour only, as Apple's Reduce Motion does: no shrink.
  const reduce = useReducedMotionConfig();
  const shared = {
    className: classes,
    // Icon only: the label names it. Otherwise its text does, unless an aria-label is given
    // (a glyph such as "M" for Medium).
    "aria-label": iconOnly ? label : (props as { "aria-label"?: string })["aria-label"],
    "aria-busy": loading || undefined,
    "aria-pressed": isToggle ? Boolean(pressed) : undefined,
    // For ButtonGroup's join colour.
    "data-variant": variant,
    whileTap: live && !grouped && !reduce ? motionRole.press.whileTap : undefined,
    transition: motionRole.press.transition,
  };

  if (props.href !== undefined) {
    const { onClick, ...anchor } = elementProps(props);
    return (
      <motion.a
        {...anchor}
        {...shared}
        href={disabled ? undefined : anchor.href}
        role={disabled ? "link" : undefined}
        tabIndex={disabled ? -1 : anchor.tabIndex}
        aria-disabled={disabled || undefined}
        onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
          if (!live) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
      >
        {inner}
      </motion.a>
    );
  }

  const { onClick, type, ...button } = elementProps(props);
  return (
    <motion.button
      {...button}
      {...shared}
      type={type ?? "button"}
      disabled={disabled}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        if (!live) {
          event.preventDefault();
          return;
        }
        if (isToggle) onPressedChange?.(!pressed);
        onClick?.(event);
      }}
    >
      {inner}
    </motion.button>
  );
}
