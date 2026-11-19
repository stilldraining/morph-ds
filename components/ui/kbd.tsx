// morph-ds kbd 933cca55. Its guide is kbd.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

/** Keys with a name. The four modifiers differ by computer; the rest read the same everywhere. */
export type KeyName = "mod" | "shift" | "alt" | "ctrl" | "enter" | "esc" | "tab" | "space" | "backspace" | "up" | "down" | "left" | "right";

export type Platform = "mac" | "other";

/** What each named key shows, and what a screen reader says when that differs. */
const named: Record<KeyName, Record<Platform, readonly [shown: string, spoken?: string]>> = {
  mod: { mac: ["⌘", "Command"], other: ["Ctrl"] },
  shift: { mac: ["⇧", "Shift"], other: ["Shift"] },
  alt: { mac: ["⌥", "Option"], other: ["Alt"] },
  ctrl: { mac: ["⌃", "Control"], other: ["Ctrl"] },
  enter: { mac: ["Enter"], other: ["Enter"] },
  esc: { mac: ["Esc"], other: ["Esc"] },
  tab: { mac: ["Tab"], other: ["Tab"] },
  space: { mac: ["Space"], other: ["Space"] },
  backspace: { mac: ["Backspace"], other: ["Backspace"] },
  up: { mac: ["↑", "Up"], other: ["↑", "Up"] },
  down: { mac: ["↓", "Down"], other: ["↓", "Down"] },
  left: { mac: ["←", "Left"], other: ["←", "Left"] },
  right: { mac: ["→", "Right"], other: ["→", "Right"] },
};

const isNamed = (key: string): key is KeyName => key in named;

/*
 * Which computer this is. The server and the first render in the browser both say
 * "other", so the markup always matches; a Mac then switches to its symbols.
 */
const detect = (): Platform => {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = nav.userAgentData?.platform ?? nav.userAgent;
  return /mac|iphone|ipad/i.test(platform) ? "mac" : "other";
};
const subscribe = () => () => {};
const onServer = (): Platform => "other";

/** One key, 20px: a quiet fill, in the text colour of whatever it sits in. One size everywhere. */
const keyClasses = "inline-flex h-5 min-w-5 items-center justify-center rounded-inline bg-lift-hover px-1 text-label-sm whitespace-nowrap select-none";

/*
 * Only for docs and tests: every Kbd inside shows one computer's keys, including those drawn
 * by other parts (a tooltip's, a menu item's). Leave it out in product UI.
 */
const PlatformContext = React.createContext<Platform | undefined>(undefined);
export function KbdPlatform({ platform, children }: { platform: Platform; children: React.ReactNode }) {
  return <PlatformContext value={platform}>{children}</PlatformContext>;
}

/** The face of a named key, with a spoken name for screen readers when it shows a symbol. */
function Face({ name, platform }: { name: string; platform: Platform }) {
  if (!isNamed(name)) return name;
  const [shown, spoken] = named[name][platform];
  if (!spoken) return shown;
  return (
    <>
      <span aria-hidden>{shown}</span>
      <span className="sr-only">{spoken}</span>
    </>
  );
}

type CommonProps = Omit<React.ComponentProps<"kbd">, "children"> & {
  /** Only for docs and tests, to show one computer's keys. Leave it out in product UI. */
  platform?: Platform;
};

export type KbdProps =
  | (CommonProps & {
      /** A key written as it reads, such as "K" or "F2". */
      children: React.ReactNode;
      keys?: never;
    })
  | (CommonProps & {
      /**
       * One key or a shortcut, shown side by side. Named keys show what this computer
       * calls them: "mod" is ⌘ on a Mac and Ctrl elsewhere. Anything else shows as written.
       */
      keys: readonly (KeyName | (string & {}))[];
      children?: never;
    });

/**
 * A key on the keyboard, in text. Not clickable and never moves. Its text takes the
 * colour of what it sits in, like an icon, so keep that text secondary or brighter.
 */
export function Kbd({ keys, children, platform: forced, className, ...props }: KbdProps) {
  const detected = React.useSyncExternalStore(subscribe, detect, onServer);
  const shown = React.useContext(PlatformContext);
  const platform = forced ?? shown ?? detected;

  if (keys === undefined || keys.length === 1) {
    return (
      <kbd className={cn(keyClasses, className)} {...props}>
        {keys ? <Face name={keys[0]} platform={platform} /> : children}
      </kbd>
    );
  }
  // The HTML standard's form for a shortcut: one <kbd> per key, inside an outer one.
  return (
    <kbd className={cn("inline-flex items-center gap-1", className)} {...props}>
      {keys.map((name, i) => (
        <kbd key={`${name}-${i}`} className={keyClasses}>
          <Face name={name} platform={platform} />
        </kbd>
      ))}
    </kbd>
  );
}
