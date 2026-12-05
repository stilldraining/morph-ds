"use client";

import * as React from "react";
import { FileCode } from "lucide-react";
import { AnimatePresence, motion, useReducedMotionConfig } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Icon } from "@/components/ui/icon";

export type CodeBlockFrameProps = {
  /** The file name or language, in the header. */
  title: string;
  /** Highlighted HTML from highlight(), and the plain code to copy. */
  html: string;
  text: string;
  /** Long code shows this many lines, fading at the foot, with "Show all". */
  peek?: number | false;
  lineNumbers?: boolean;
  /**
   * Under a preview, on its solid surface: no header, the copy button floats, and the code
   * folds to 128px behind a fade into that surface with "View code" in the middle.
   */
  attached?: boolean;
  /** After a copy, a toast says this: where to paste it. */
  copiedNote?: string;
  className?: string;
};

/**
 * The browser side of a code block: its header, copying and showing all of a long block.
 * Rendered by CodeBlock; use CodeBlock rather than this.
 */
export function CodeBlockFrame(props: CodeBlockFrameProps) {
  return props.attached ? <AttachedFrame {...props} /> : <StandaloneFrame {...props} />;
}

/*
 * Opening, in both forms: the code grows to its full height on the layout role (Motion animates
 * the height to "auto"); with reduced motion it jumps. It opens on the click, so what opened it
 * fades where it was, nothing can be pressed twice mid-grow, and focus moves at once from that
 * button (now gone) to the copy button. Once open it stays open, and nothing caps its height, so
 * a change of code resizes it.
 */
function useOpening(copyArea: React.RefObject<HTMLElement | null>) {
  const reduce = useReducedMotionConfig();
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (open) copyArea.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [open, copyArea]);
  const grow = reduce ? motionRole.instant : motionRole.layout;
  return { open, openAll: () => setOpen(true), grow };
}

function StandaloneFrame({ title, html, text, peek = 12, lineNumbers = false, copiedNote, className }: CodeBlockFrameProps) {
  const header = React.useRef<HTMLDivElement>(null);
  const { open, openAll, grow } = useOpening(header);
  const lines = text.split("\n").length;
  // Only worth folding when more than a few lines would be hidden.
  const folds = peek !== false && lines > peek + 4;
  const collapsed = folds && !open;
  const peekHeight = `calc(${peek} * var(--leading-14) + 0.75rem)`;

  return (
    <div className={cn("relative overflow-hidden rounded-card border border-line-subtle bg-lift text-fg-default", className)}>
      <div ref={header} className="flex h-10 items-center gap-2 border-b border-line-subtle pr-1 pl-4">
        {/* A file name, which can be long, truncates; copy always fits. */}
        <span className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
          <Icon icon={FileCode} className="text-fg-secondary" />
          <span className="min-w-0 truncate text-code-sm text-fg-secondary">{title}</span>
        </span>
        <CopyButton text={text} copiedNote={copiedNote} />
      </div>
      <div className="relative">
        {/* Folded, the code fades out toward its foot. Opening, the fade rides the growing edge and
            shortens to nothing as it arrives, so the last lines are revealed rather than snapping in.
            The fold clips here, so the code keeps its own sideways scroll. */}
        <motion.div
          initial={false}
          animate={folds ? { height: open ? "auto" : peekHeight, "--fade-foot": open ? "0rem" : "3rem" } : undefined}
          transition={grow}
          className={cn(folds && "mask-fade-foot overflow-hidden")}
        >
          <div className={cn("code-body", lineNumbers && "code-numbers")} dangerouslySetInnerHTML={{ __html: html }} />
        </motion.div>
        {/* At the foot of the fold, where the code has already faded out. It stays there as it fades. */}
        <AnimatePresence initial={false}>
          {collapsed && (
            <motion.div
              exit={{ opacity: 0 }}
              transition={motionRole.fade}
              className="pointer-events-none absolute inset-x-0 top-0 flex items-end justify-center pb-3"
              style={{ height: peekHeight }}
            >
              <Button size="sm" aria-expanded={false} onClick={openAll} className="pointer-events-auto">
                {`Show all ${lines} lines`}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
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
function AttachedFrame({ html, text, copiedNote, className }: CodeBlockFrameProps) {
  const id = React.useId();
  const copyArea = React.useRef<HTMLDivElement>(null);
  const { open, openAll, grow } = useOpening(copyArea);
  return (
    <motion.div
      id={id}
      initial={false}
      animate={{ height: open ? "auto" : "8rem" }}
      transition={grow}
      className={cn("relative overflow-hidden border-t border-line-subtle bg-surface-1", className)}
    >
      <div className="code-body pr-12" dangerouslySetInnerHTML={{ __html: html }} />
      <div ref={copyArea} className="absolute top-2 right-3">
        <CopyButton text={text} copiedNote={copiedNote} />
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
              <Button size="sm" aria-expanded={false} aria-controls={id} onClick={openAll}>
                View code
              </Button>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
