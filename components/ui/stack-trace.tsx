"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export interface StackFrame {
  id: string;
  functionName: string;
  filePath: string;
  lineNumber: number;
  columnNumber: number;
  /** Source lines around the call site. */
  contextSnippet?: string;
  /** False for frames from dependencies, the runtime or the framework. */
  isApplicationCode: boolean;
}

export interface StackTraceProps extends Omit<React.ComponentProps<"section">, "children"> {
  errorMessage: string;
  errorType: string;
  /** Innermost frame first. */
  frames: StackFrame[];
  /** When provided, each frame's location renders as a button, e.g. to open it in an editor. */
  onFrameClick?: (frame: StackFrame) => void;
}

type Row = { kind: "frame"; frame: StackFrame; index: number } | { kind: "hidden"; count: number; key: string };

/** Collapses each run of hidden vendor frames into a single placeholder row. */
function toRows(frames: StackFrame[], showVendor: boolean): Row[] {
  const rows: Row[] = [];
  frames.forEach((frame, index) => {
    if (showVendor || frame.isApplicationCode) {
      rows.push({ kind: "frame", frame, index });
      return;
    }
    const last = rows[rows.length - 1];
    if (last?.kind === "hidden") last.count++;
    else rows.push({ kind: "hidden", count: 1, key: `hidden-${frame.id}` });
  });
  return rows;
}

export function StackTrace({ errorMessage, errorType, frames, onFrameClick, className, ...props }: StackTraceProps) {
  const appFrameCount = frames.filter((f) => f.isApplicationCode).length;
  const vendorCount = frames.length - appFrameCount;
  // With no application frames, hiding vendor frames would leave nothing to read.
  const [showVendor, setShowVendor] = React.useState(appFrameCount === 0);
  const [openIds, setOpenIds] = React.useState<Set<string>>(() => {
    const firstApp = frames.find((f) => f.isApplicationCode && f.contextSnippet);
    return new Set(firstApp ? [firstApp.id] : []);
  });
  const headingId = React.useId();

  const rows = toRows(frames, showVendor);

  function toggle(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section
      aria-labelledby={headingId}
      className={cn("overflow-hidden rounded-lg border border-surface-2 bg-surface-1 text-sm text-foreground-primary", className)}
      {...props}
    >
      <header className="space-y-1 bg-danger-soft p-3 text-danger">
        <h3 id={headingId} className="flex items-center gap-2 font-mono font-bold">
          <span aria-hidden="true">✕</span>
          {errorType}
        </h3>
        <p className="font-mono text-xs whitespace-pre-wrap wrap-anywhere">{errorMessage}</p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-2 border-y border-surface-3 px-3 py-2">
        <p className="text-xs text-foreground-secondary">
          {frames.length} frame{frames.length === 1 ? "" : "s"} · {appFrameCount} in your code
        </p>
        {vendorCount > 0 && (
          <Button
            size="sm"
            variant="secondary"
            aria-pressed={showVendor}
            onClick={() => setShowVendor((show) => !show)}
            className="h-7 px-2 text-xs aria-pressed:bg-action aria-pressed:text-action-fg aria-pressed:hover:bg-action-hover"
          >
            Show vendor frames ({vendorCount})
          </Button>
        )}
      </div>

      <ol aria-label="Stack frames, innermost first" className="divide-y divide-surface-3">
        {rows.map((row) =>
          row.kind === "hidden" ? (
            <li key={row.key} className="px-3 py-1.5 font-mono text-xs text-foreground-secondary">
              <span aria-hidden="true">⋯ </span>
              {row.count} vendor frame{row.count === 1 ? "" : "s"} hidden
            </li>
          ) : (
            <FrameRow
              key={row.frame.id}
              frame={row.frame}
              index={row.index}
              isOpen={openIds.has(row.frame.id)}
              onToggle={toggle}
              onFrameClick={onFrameClick}
            />
          )
        )}
      </ol>
    </section>
  );
}

function FrameRow({
  frame,
  index,
  isOpen,
  onToggle,
  onFrameClick,
}: {
  frame: StackFrame;
  index: number;
  isOpen: boolean;
  onToggle: (id: string) => void;
  onFrameClick?: (frame: StackFrame) => void;
}) {
  const snippetId = React.useId();
  const location = `${frame.filePath}:${frame.lineNumber}:${frame.columnNumber}`;
  const name = (
    <span className={cn("font-mono text-xs", frame.isApplicationCode ? "font-bold" : "text-foreground-secondary")}>
      {frame.functionName}
    </span>
  );

  return (
    <li data-application={frame.isApplicationCode || undefined} className="px-3 py-2">
      <div className="flex items-start gap-2">
        <span aria-hidden="true" className="w-5 shrink-0 text-right font-mono text-xs text-foreground-secondary">
          {index}
        </span>
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            {frame.contextSnippet ? (
              <button
                type="button"
                onClick={() => onToggle(frame.id)}
                aria-expanded={isOpen}
                aria-controls={snippetId}
                className="flex items-center gap-1 rounded text-left hover:underline focus-visible:outline-2 focus-visible:outline-interactive-focus"
              >
                <span aria-hidden="true" className={cn("text-foreground-secondary transition-transform duration-150 ease-out-smooth", isOpen && "rotate-90")}>
                  ▸
                </span>
                {name}
                <span className="sr-only">, source context</span>
              </button>
            ) : (
              <span className="pl-4">{name}</span>
            )}
            <span
              className={cn(
                "rounded px-1.5 text-xs font-semibold",
                frame.isApplicationCode ? "bg-info-soft text-info" : "bg-surface-3 text-foreground-secondary"
              )}
            >
              {frame.isApplicationCode ? "Your code" : "Vendor"}
            </span>
          </div>
          <div className="pl-4 font-mono text-xs text-foreground-secondary wrap-anywhere">
            {onFrameClick ? (
              <button
                type="button"
                onClick={() => onFrameClick(frame)}
                className="rounded text-left underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-interactive-focus"
              >
                <span className="sr-only">Open </span>
                {location}
              </button>
            ) : (
              location
            )}
          </div>
        </div>
      </div>
      {frame.contextSnippet && (
        <pre id={snippetId} hidden={!isOpen} className="mt-2 ml-7 overflow-x-auto rounded bg-surface-2 p-2 font-mono text-xs">
          {frame.contextSnippet}
        </pre>
      )}
    </li>
  );
}
