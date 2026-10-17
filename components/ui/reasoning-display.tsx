"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

export interface ReasoningDisplayProps extends Omit<React.ComponentProps<"div">, "children"> {
  isReasoning: boolean;
  /** Time spent reasoning so far. The parent owns the clock. */
  elapsedTimeMs: number;
  /** Latest reasoning text; streams in while `isReasoning` is true. */
  currentThought?: string;
  /** Hide the thought text behind a disclosure toggle. */
  collapsible?: boolean;
  /** Initial disclosure state when `collapsible`. */
  defaultOpen?: boolean;
}

function formatElapsed(ms: number) {
  const seconds = ms / 1000;
  if (seconds < 60) return `${seconds.toFixed(1)}s`;
  return `${Math.floor(seconds / 60)}m ${String(Math.floor(seconds % 60)).padStart(2, "0")}s`;
}

function spokenElapsed(ms: number) {
  const seconds = ms / 1000;
  if (seconds < 60) return `${seconds.toFixed(1)} seconds`;
  const minutes = Math.floor(seconds / 60);
  return `${minutes} minute${minutes === 1 ? "" : "s"} ${Math.floor(seconds % 60)} seconds`;
}

export function ReasoningDisplay({
  isReasoning,
  elapsedTimeMs,
  currentThought,
  collapsible = true,
  defaultOpen = false,
  className,
  ...props
}: ReasoningDisplayProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const panelId = React.useId();

  const thought = currentThought?.trim();
  const expanded = !collapsible || isOpen;
  const preview = thought?.split("\n").at(-1);

  const summary = (
    <>
      <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center">
        {isReasoning ? (
          <span className="size-2 rounded-full bg-info motion-safe:animate-pulse" />
        ) : (
          <span className="text-success">✓</span>
        )}
      </span>
      <span className="font-medium">{isReasoning ? "Thinking" : "Thought for"}</span>
      {/* The timer ticks constantly while reasoning; keep it out of the accessible name until it settles. */}
      <span aria-hidden={isReasoning || undefined} className="font-mono text-xs text-foreground-secondary tabular-nums">
        {formatElapsed(elapsedTimeMs)}
      </span>
    </>
  );

  return (
    <div
      data-state={isReasoning ? "reasoning" : "done"}
      aria-busy={isReasoning || undefined}
      className={cn("rounded-lg border border-surface-2 bg-surface-1 text-sm text-foreground-primary", className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2 px-3 py-2">
        {collapsible && thought ? (
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls={panelId}
            className="flex shrink-0 items-center gap-1.5 rounded focus-visible:outline-2 focus-visible:outline-interactive-focus"
          >
            <span aria-hidden="true" className={cn("text-foreground-secondary transition-transform duration-150 ease-out-smooth", isOpen && "rotate-90")}>
              ▸
            </span>
            {summary}
            <span className="sr-only"> — {isOpen ? "hide" : "show"} reasoning</span>
          </button>
        ) : (
          <div className="flex shrink-0 items-center gap-1.5">{summary}</div>
        )}
        {collapsible && !isOpen && preview && (
          <span aria-hidden="true" className="min-w-0 truncate text-xs text-foreground-secondary">
            {preview}
          </span>
        )}
      </div>

      {thought && (
        <div id={panelId} hidden={!expanded} className="border-t border-surface-3 px-3 py-2">
          {/* Streaming tokens would flood a screen reader, so only announce once the step settles. */}
          <p aria-live={isReasoning ? "off" : "polite"} className="whitespace-pre-wrap font-mono text-xs text-foreground-secondary">
            {thought}
          </p>
        </div>
      )}

      <span role="status" className="sr-only">
        {isReasoning ? "Reasoning" : `Reasoned for ${spokenElapsed(elapsedTimeMs)}`}
      </span>
    </div>
  );
}
