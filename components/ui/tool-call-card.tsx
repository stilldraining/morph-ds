"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

export type ToolCallStatus = "idle" | "executing" | "streaming" | "completed" | "failed";

export interface ToolCallCardProps extends Omit<React.ComponentProps<"section">, "children"> {
  toolName: string;
  callId: string;
  status: ToolCallStatus;
  /** Agent or subagent that made the call. */
  callerId?: string;
  durationMs?: number;
  inputArgs: Record<string, unknown>;
  outputPayload?: Record<string, unknown> | string;
  errorDetails?: string;
  isCollapsible?: boolean;
  defaultOpen?: boolean;
  onRetry?: (callId: string) => void;
}

const statusStyles: Record<ToolCallStatus, { label: string; className: string }> = {
  idle: { label: "Idle", className: "bg-surface-3 text-foreground-secondary" },
  executing: { label: "Executing", className: "bg-info-soft text-info motion-safe:animate-pulse" },
  streaming: { label: "Streaming", className: "bg-info-soft text-info motion-safe:animate-pulse" },
  completed: { label: "Completed", className: "bg-success-soft text-success" },
  failed: { label: "Failed", className: "bg-danger-soft text-danger" },
};

function formatDuration(ms: number) {
  return ms < 1000 ? `${Math.round(ms)}ms` : `${(ms / 1000).toFixed(2)}s`;
}

function formatPayload(payload: Record<string, unknown> | string) {
  return typeof payload === "string" ? payload : JSON.stringify(payload, null, 2);
}

export function ToolCallCard({
  toolName,
  callId,
  status,
  callerId,
  durationMs,
  inputArgs,
  outputPayload,
  errorDetails,
  isCollapsible = true,
  defaultOpen = true,
  onRetry,
  className,
  ...props
}: ToolCallCardProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const [copyState, setCopyState] = React.useState<"idle" | "copied" | "error">("idle");
  const bodyId = React.useId();
  const headingId = React.useId();
  const resetTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(resetTimer.current), []);

  const expanded = !isCollapsible || isOpen;
  const isLive = status === "executing" || status === "streaming";
  const hasOutput = outputPayload !== undefined;
  const { label: statusLabel, className: statusClassName } = statusStyles[status];

  async function handleCopy() {
    clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(
        JSON.stringify({ inputArgs, outputPayload }, null, 2)
      );
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    resetTimer.current = setTimeout(() => setCopyState("idle"), 2000);
  }

  return (
    <section
      aria-labelledby={headingId}
      aria-busy={isLive || undefined}
      data-status={status}
      className={cn(
        "overflow-hidden rounded-lg border border-surface-2 bg-surface-1 text-sm text-foreground-primary",
        className
      )}
      {...props}
    >
      <header className="flex flex-wrap items-center justify-between gap-2 bg-surface-2 p-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h3 id={headingId} className="truncate font-mono font-bold">
            {toolName}
          </h3>
          <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", statusClassName)}>
            {statusLabel}
          </span>
          {callerId && <span className="text-xs text-foreground-secondary">by {callerId}</span>}
        </div>
        <div className="flex items-center gap-2">
          {durationMs !== undefined && (
            <span className="font-mono text-xs text-foreground-secondary">
              <span className="sr-only">Duration: </span>
              {formatDuration(durationMs)}
            </span>
          )}
          {isCollapsible && (
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls={bodyId}
              className="rounded px-2 py-1 text-xs font-medium transition-elevation hover:bg-surface-3 active:bg-surface-4 focus-visible:outline-2 focus-visible:outline-interactive-focus"
            >
              {isOpen ? "Collapse" : "Expand"}
              <span className="sr-only"> {toolName} details</span>
            </button>
          )}
        </div>
      </header>

      <div id={bodyId} hidden={!expanded} className="space-y-3 border-t border-surface-3 p-3">
        <div>
          <h4 className="mb-1 text-caption text-foreground-secondary">Input arguments</h4>
          <pre className="overflow-x-auto rounded bg-surface-2 p-2 font-mono text-xs">
            {JSON.stringify(inputArgs, null, 2)}
          </pre>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <h4 className="text-caption text-foreground-secondary">Output payload</h4>
            {hasOutput && (
              <button
                type="button"
                onClick={handleCopy}
                className="rounded px-1 text-xs font-medium text-foreground-primary underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-interactive-focus"
              >
                {copyState === "copied" ? "Copied" : copyState === "error" ? "Copy failed" : "Copy call JSON"}
              </button>
            )}
          </div>
          {/* Announces streamed output without re-reading the whole payload. */}
          <pre
            aria-live={isLive ? "polite" : "off"}
            className="overflow-x-auto rounded bg-surface-2 p-2 font-mono text-xs"
          >
            {hasOutput ? formatPayload(outputPayload) : isLive ? "Waiting for output…" : "No output"}
          </pre>
        </div>

        {errorDetails && (
          <div role="alert" className="rounded border border-danger/30 bg-danger-soft p-2 font-mono text-xs text-danger">
            <strong>Error:</strong> {errorDetails}
          </div>
        )}

        {status === "failed" && onRetry && (
          <button
            type="button"
            onClick={() => onRetry(callId)}
            className="rounded-md bg-danger px-3 py-1 text-xs font-medium text-surface-0 transition-elevation hover:bg-danger-hover active:bg-danger/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-interactive-focus"
          >
            Retry {toolName}
          </button>
        )}
      </div>

      <span role="status" className="sr-only">
        {copyState === "copied" ? "Copied to clipboard" : copyState === "error" ? "Copy failed" : ""}
      </span>
    </section>
  );
}
