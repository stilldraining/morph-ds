"use client";

import * as React from "react";
import { Check, Copy, FileCode, Terminal } from "lucide-react";
import type { LucideProps } from "lucide-react";
import { AnimatePresence, motion, useAnimate, useReducedMotionConfig } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole, timing } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { toast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";
const managers: readonly PackageManager[] = ["pnpm", "npm", "yarn", "bun"];

/*
 * The package manager chosen on any install command: shared by every block on the
 * page, and remembered between visits. The server and the first render say pnpm.
 */
const storageKey = "morph-ds:package-manager";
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
  /**
   * Under a preview, on its solid surface: no header, the copy button floats, and the code
   * folds to 128px behind a fade into that surface with "View code" in the middle.
   */
  attached?: boolean;
  /** Hears whether a copy worked. */
  onCopy?: (copied: boolean) => void;
  /** After a copy, a toast says this: where to paste it. */
  copiedNote?: string;
  /** One line, for a command; title is then the word before it (or empty). */
  line?: boolean;
  /** With line: shows "$ " before the command. */
  prompt?: boolean;
  /** With line: a tooltip on the command. */
  hint?: string;
  className?: string;
};

/**
 * The browser side of a code block: its header, copying, showing all of a long block,
 * and the package manager switch. Rendered by CodeBlock; use CodeBlock rather than this.
 */
export function CodeBlockFrame(props: CodeBlockFrameProps) {
  const { copiedNote, onCopy } = props;
  const command = Boolean(props.commands) || Boolean(props.prompt);
  // A copy can end in a toast saying where to paste it: people copy to paste somewhere.
  const heard = (copied: boolean) => {
    onCopy?.(copied);
    if (!copiedNote) return;
    if (copied) toast(command ? "Command copied" : "Code copied", { description: copiedNote });
    else toast.error("Couldn't copy", { description: "The browser blocked the clipboard here." });
  };
  const frame = { ...props, onCopy: heard };
  if (props.line) return <LineFrame {...frame} />;
  return props.attached ? <AttachedFrame {...frame} /> : <StandaloneFrame {...frame} />;
}

/*
 * One line: a command in a 32px box, a word before it if given, and copy. "$" and the word
 * are interface, not the command: the arrow cursor, and a hand-selected command copies
 * without them. Install commands follow the package manager chosen on any code block.
 */
function LineFrame({ title, text = "", commands, prompt = false, hint, onCopy, className }: CodeBlockFrameProps) {
  const manager = useManager();
  const shown = commands ? commands[manager].text : text;
  const content = (
    <span tabIndex={hint ? 0 : undefined} className="inline-flex min-w-0 items-center gap-related rounded-inline outline-none focus-ring">
      {title && <span className="cursor-default text-label-sm text-fg-tertiary select-none">{title}</span>}
      <code className="truncate text-code-sm text-fg-default">
        {prompt && <span className="cursor-default text-fg-tertiary select-none">$ </span>}
        {shown}
      </code>
    </span>
  );
  return (
    <span className={cn("inline-flex h-control-sm max-w-full min-w-0 items-center gap-related rounded-control border border-line-subtle bg-lift pl-3 whitespace-nowrap", className)}>
      {hint ? (
        <Tooltip content={hint} side="bottom" align="start">
          {content}
        </Tooltip>
      ) : (
        content
      )}
      <CopyButton text={shown} label={prompt ? "Copy the command" : "Copy code"} onCopy={onCopy} />
    </span>
  );
}

/*
 * Opening, in both forms: the code grows to its full height on the layout role; with
 * reduced motion it jumps. Once open it stays open, and focus moves from the button that
 * opened it (now gone) to the copy button.
 */
function useOpening<E extends HTMLElement>(copyArea: React.RefObject<HTMLElement | null>) {
  const reduce = useReducedMotionConfig();
  const [body, animate] = useAnimate<E>();
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (open) copyArea.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [open, copyArea]);
  const openAll = (property: "height" | "maxHeight") => {
    const el = body.current;
    if (!el || reduce) return setOpen(true);
    const from = el.getBoundingClientRect().height;
    if (property === "height") setOpen(true);
    // Once the spring settles nothing caps the height, so a change of code resizes it.
    animate(el, { [property]: [from, el.scrollHeight] }, motionRole.layout).then(() => {
      el.style[property] = "";
      setOpen(true);
    });
  };
  return { body, open, openAll };
}

function StandaloneFrame({ title, html, text = "", commands, peek = 12, lineNumbers = false, onCopy, className }: CodeBlockFrameProps) {
  const manager = useManager();
  const header = React.useRef<HTMLDivElement>(null);
  const { body, open, openAll } = useOpening<HTMLDivElement>(header);
  // The first command shows at once; a switch fades the new one in.
  const [first] = React.useState(manager);
  const lines = text.split("\n").length;
  // Only worth folding when more than a few lines would be hidden.
  const folds = !commands && peek !== false && lines > peek + 4;
  const collapsed = folds && !open;
  const shown = commands ? commands[manager] : { html: html ?? "", text };

  return (
    <div className={cn("@container relative overflow-hidden rounded-card border border-line-subtle bg-lift text-fg-default", className)}>
      <div ref={header} className="flex h-10 items-center gap-2 border-b border-line-subtle pr-1 pl-4">
        {/* In a narrow block the name gives way first, so the switch and copy always fit. With
            the package manager switch, "Terminal" needs 384px to show whole; below that it goes,
            rather than being cut to "Term…". A file name, which can be long, truncates. */}
        <span className={cn("flex min-w-0 flex-1 items-center gap-2 overflow-hidden", commands && "@max-sm:invisible")}>
          <Icon icon={commands ? Terminal : FileCode} className="text-fg-secondary" />
          <span className="min-w-0 truncate text-code-sm text-fg-secondary">{commands ? "Terminal" : title}</span>
        </span>
        {commands && (
          // Plain: the header is already a bar, so a track inside it would be a box too many.
          <SegmentedControl
            plain
            label="Package manager"
            value={manager}
            onValueChange={chooseManager}
            options={managers.map((m) => ({ value: m, label: m }))}
          />
        )}
        <CopyButton text={shown.text} onCopy={onCopy} />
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
        {/* At the foot, where the code has already faded out. */}
        {collapsed && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center">
            <Button size="sm" aria-expanded={false} onClick={() => openAll("maxHeight")}>
              {`Show all ${lines} lines`}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/*
 * Attached under a preview, as on the component page's stage (round 5's design): a 128px
 * fold on the solid raised surface, behind a fade into it, with View code in the middle.
 * The fade covers the code with that surface's colour, which is why it needs a solid
 * surface; the fade itself goes on the fade role. The copy button works while folded too.
 */
function AttachedFrame({ html = "", text = "", onCopy, className }: CodeBlockFrameProps) {
  const id = React.useId();
  const copyArea = React.useRef<HTMLDivElement>(null);
  const { body, open, openAll } = useOpening<HTMLDivElement>(copyArea);
  return (
    <div ref={body} id={id} className={cn("relative overflow-hidden border-t border-line-subtle bg-surface-1", !open && "h-32", className)}>
      <div className="code-body pr-12" dangerouslySetInnerHTML={{ __html: html }} />
      <div ref={copyArea} className="absolute top-2 right-3">
        <CopyButton text={text} onCopy={onCopy} />
      </div>
      <AnimatePresence initial={false}>
        {!open && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={motionRole.fade}
            className="pointer-events-none absolute inset-0 grid place-items-center bg-linear-to-b from-surface-1/20 to-surface-1 to-78%"
          >
            {/* A solid plate, so code under the see-through Secondary fill never shows through. */}
            <span className="pointer-events-auto inline-flex rounded-control bg-surface-1">
              <Button size="sm" aria-expanded={false} aria-controls={id} onClick={() => openAll("height")}>
                View code
              </Button>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
