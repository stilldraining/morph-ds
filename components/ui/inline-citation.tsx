"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

export interface SourceCitation {
  id: number;
  title: string;
  url: string;
  snippet: string;
  author?: string;
}

export interface InlineCitationProps extends Omit<React.ComponentProps<"sup">, "children"> {
  /** Number shown in the badge, e.g. 1 for "[1]". */
  index: number;
  citation: SourceCitation;
  /** Overrides the default "[n]" badge label. */
  children?: React.ReactNode;
  /** Id of a footnote or source-list entry that describes this citation. */
  describedById?: string;
  onOpen?: (citation: SourceCitation) => void;
}

/**
 * Citation badge with a source popover. Built only from phrasing elements so
 * it can sit inside a <p>.
 */
export function InlineCitation({
  index,
  citation,
  children,
  describedById,
  onOpen,
  className,
  ...props
}: InlineCitationProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [alignRight, setAlignRight] = React.useState(false);
  const rootRef = React.useRef<HTMLElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const popoverId = React.useId();
  const titleId = React.useId();

  // Flip the popover to the left side when the badge is near the right edge.
  React.useLayoutEffect(() => {
    if (!isOpen || !triggerRef.current) return;
    const { left } = triggerRef.current.getBoundingClientRect();
    setAlignRight(left + 288 > window.innerWidth - 16);
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  function toggle() {
    if (!isOpen) onOpen?.(citation);
    setIsOpen((open) => !open);
  }

  return (
    <sup ref={rootRef} className={cn("relative inline-block align-super text-[0.7em] leading-none", className)} {...props}>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? popoverId : undefined}
        aria-describedby={describedById}
        aria-label={`Source ${index}: ${citation.title}`}
        className={cn(
          "mx-0.5 rounded px-1 py-0.5 font-mono font-semibold transition-elevation",
          // Grow the hit area past the small visual badge.
          "relative before:absolute before:-inset-x-1 before:-inset-y-2 before:content-['']",
          "bg-info-soft text-info hover:bg-action hover:text-action-fg",
          "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-interactive-focus",
          isOpen && "bg-action text-action-fg"
        )}
      >
        {children ?? `[${index}]`}
      </button>

      {isOpen && (
        <span
          id={popoverId}
          role="dialog"
          aria-labelledby={titleId}
          className={cn(
            "absolute top-full z-50 mt-1 block w-72 max-w-[calc(100vw-2rem)] rounded-lg border border-surface-3 bg-surface-4 p-3 text-left align-baseline font-sans text-xs leading-normal text-foreground-primary",
            alignRight ? "right-0" : "left-0"
          )}
        >
          <span id={titleId} className="block font-semibold">
            [{index}] {citation.title}
          </span>
          {citation.author && <span className="mt-0.5 block text-foreground-secondary">{citation.author}</span>}
          <span className="mt-1.5 block text-foreground-secondary">{citation.snippet}</span>
          <a
            href={citation.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-medium text-foreground-primary underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-interactive-focus"
          >
            Open source<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </span>
      )}
    </sup>
  );
}
