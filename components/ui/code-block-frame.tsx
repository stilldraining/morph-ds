"use client";

import * as React from "react";
import { Check, Copy, FileCode, Terminal } from "lucide-react";
import type { LucideProps } from "lucide-react";
import { motion, useAnimate, useReducedMotionConfig } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole, timing } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SegmentedControl } from "@/components/ui/segmented-control";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";
const managers: readonly PackageManager[] = ["pnpm", "npm", "yarn", "bun"];

/*
 * The package manager chosen on any install command: shared by every block on the
 * page, and remembered between visits. The server and the first render say pnpm.
 */
const storageKey = "ai-native:package-manager";
let chosen: PackageManager | null = null;
const listeners = new Set<() => void>();
const readManager = (): PackageManager => {
  if (chosen) return chosen;
  try {
    const saved = window.localStorage.getItem(storageKey);
    chosen = managers.includes(saved as PackageManager) ? (saved as PackageManager) : "pnpm";
  } catch {
    chosen = "pnpm";
  }
  return chosen;
};
const chooseManager = (next: PackageManager) => {
  chosen = next;
  try {
    window.localStorage.setItem(storageKey, next);
  } catch {}
  listeners.forEach((listener) => listener());
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const useManager = () => React.useSyncExternalStore(subscribe, readManager, () => "pnpm" as const);

/**
 * The copy icon and the tick, layered in one icon's space: they crossfade on the fade role.
 * Handed to Button as its icon, so it takes the Button's size, stroke and colour; the tick
 * keeps its own green.
 */
function CopyGlyph({ copied, className }: LucideProps & { copied: boolean }) {
  return (
    <span aria-hidden className={cn(className, "inline-grid")}>
      <motion.span className="col-start-1 row-start-1 inline-flex" initial={false} animate={{ opacity: copied ? 0 : 1 }} transition={motionRole.fade}>
        <Icon icon={Copy} />
      </motion.span>
      <motion.span className="col-start-1 row-start-1 inline-flex text-fg-positive" initial={false} animate={{ opacity: copied ? 1 : 0 }} transition={motionRole.fade}>
        <Icon icon={Check} />
      </motion.span>
    </span>
  );
}

/**
 * Copies the text: a ghost Button whose icon crossfades to a tick for a moment, and
 * "Copied" is read out. onCopy hears whether it worked, so a page can add a toast saying
 * where to paste it. Also used by the component page: its install command and the code
 * under its stage.
 */
export function CopyButton({ text, label = "Copy code", onCopy }: { text: string; label?: string; onCopy?: (copied: boolean) => void }) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), timing.copied);
    return () => window.clearTimeout(timer);
  }, [copied]);
  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        label={label}
        icon={<CopyGlyph copied={copied} />}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            onCopy?.(true);
          } catch {
            setCopied(false);
            onCopy?.(false);
          }
        }}
      />
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}

export type CodeBlockFrameProps = {
  /** The file name or language, in the header. */
  title: string;
  /** Highlighted HTML from highlight(), and the plain code to copy. */
  html?: string;
  text?: string;
  /** Install commands: one highlighted command per package manager. */
  commands?: Record<PackageManager, { html: string; text: string }>;
  /** Long code shows this many lines, fading at the foot, with "Show all". */
  peek?: number | false;
  lineNumbers?: boolean;
  className?: string;
};

/**
 * The browser side of a code block: its header, copying, showing all of a long block,
 * and the package manager switch. Rendered by CodeBlock; use CodeBlock rather than this.
 */
export function CodeBlockFrame({ title, html, text = "", commands, peek = 12, lineNumbers = false, className }: CodeBlockFrameProps) {
  const manager = useManager();
  const reduce = useReducedMotionConfig();
  const [body, animate] = useAnimate<HTMLDivElement>();
  const [open, setOpen] = React.useState(false);
  // The first command shows at once; a switch fades the new one in.
  const [first] = React.useState(manager);
  const lines = text.split("\n").length;
  // Only worth folding when more than a few lines would be hidden.
  const folds = !commands && peek !== false && lines > peek + 4;
  const collapsed = folds && !open;
  const shown = commands ? commands[manager] : { html: html ?? "", text };

  /** Opens to full height, or back to the peek, on the layout role; with reduced motion it jumps. */
  const toggle = () => {
    const el = body.current;
    if (!el || reduce) return setOpen(!open);
    const from = el.getBoundingClientRect().height;
    const style = getComputedStyle(el.querySelector("pre") ?? el);
    const to = open ? Number(peek) * parseFloat(style.lineHeight) + parseFloat(style.paddingTop) : el.scrollHeight;
    // The body is a plain element, so once the spring settles React's style takes over again:
    // open, nothing caps the height; closed, the peek.
    animate(el, { maxHeight: [from, to] }, motionRole.layout).then(() => setOpen(!open));
  };

  return (
    <div className={cn("relative overflow-hidden rounded-card border border-line-subtle bg-lift text-fg-default", className)}>
      <div className="flex h-10 items-center gap-2 border-b border-line-subtle pr-1 pl-4">
        <Icon icon={commands ? Terminal : FileCode} className="text-fg-secondary" />
        <span className="min-w-0 flex-1 truncate text-code-sm text-fg-secondary">{commands ? "Terminal" : title}</span>
        {commands && (
          <SegmentedControl
            label="Package manager"
            value={manager}
            onValueChange={chooseManager}
            options={managers.map((m) => ({ value: m, label: m }))}
          />
        )}
        <CopyButton text={shown.text} />
      </div>
      <div className="relative">
        {commands ? (
          <motion.div key={manager} initial={manager !== first ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={motionRole.fade}>
            <div className="code-body" dangerouslySetInnerHTML={{ __html: shown.html }} />
          </motion.div>
        ) : (
          <div
            ref={body}
            className={cn("code-body", lineNumbers && "code-numbers", collapsed && "mask-fade-bottom overflow-hidden")}
            style={collapsed ? { maxHeight: `calc(${peek} * var(--leading-14) + 0.75rem)` } : undefined}
            dangerouslySetInnerHTML={{ __html: shown.html }}
          />
        )}
        {folds && (
          <div className={cn("flex justify-center", collapsed ? "absolute inset-x-0 bottom-3" : "pb-3")}>
            <Button size="sm" variant={collapsed ? "secondary" : "ghost"} aria-expanded={!collapsed} onClick={toggle}>
              {collapsed ? `Show all ${lines} lines` : "Show less"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
