"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export type LogStream = "stdout" | "stderr" | "system";

export interface TerminalLog {
  id: string;
  timestamp: Date;
  stream: LogStream;
  message: string;
}

export interface TerminalProps extends Omit<React.ComponentProps<"section">, "children"> {
  logs: TerminalLog[];
  /** Follow new output. Pauses while the user is scrolled up. */
  autoScroll?: boolean;
  /** CSS max-height of the output area; numbers are pixels. */
  maxHeight?: number | string;
  onClear?: () => void;
  title?: string;
}

type Filter = "all" | LogStream;

const streamMeta: Record<LogStream, { tag: string; srLabel: string; className: string }> = {
  stdout: { tag: "OUT", srLabel: "Output: ", className: "" },
  stderr: { tag: "ERR", srLabel: "Error: ", className: "bg-danger-soft text-danger" },
  system: { tag: "SYS", srLabel: "System: ", className: "italic text-foreground-secondary" },
};

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "stdout", label: "stdout" },
  { value: "stderr", label: "stderr" },
  { value: "system", label: "system" },
];

/** Distance from the bottom, in px, that still counts as "following". */
const PIN_THRESHOLD = 8;

function formatTime(date: Date) {
  const pad = (n: number, len = 2) => String(n).padStart(len, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${pad(date.getMilliseconds(), 3)}`;
}

export function Terminal({
  logs,
  autoScroll = true,
  maxHeight = "20rem",
  onClear,
  title = "Terminal",
  className,
  ...props
}: TerminalProps) {
  const [filter, setFilter] = React.useState<Filter>("all");
  const [isPinned, setIsPinned] = React.useState(true);
  const [countWhenPaused, setCountWhenPaused] = React.useState(0);
  const outputRef = React.useRef<HTMLDivElement>(null);
  const headingId = React.useId();

  const visible = filter === "all" ? logs : logs.filter((log) => log.stream === filter);
  const lastId = visible.at(-1)?.id;
  const following = autoScroll && isPinned;
  const unseen = Math.max(visible.length - countWhenPaused, 0);

  React.useLayoutEffect(() => {
    const el = outputRef.current;
    if (el && following) el.scrollTop = el.scrollHeight;
  }, [following, lastId, visible.length]);

  function handleScroll() {
    const el = outputRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight <= PIN_THRESHOLD;
    if (atBottom !== isPinned) {
      setIsPinned(atBottom);
      if (!atBottom) setCountWhenPaused(visible.length);
    }
  }

  return (
    <section
      aria-labelledby={headingId}
      className={cn("overflow-hidden rounded-lg border border-surface-2 bg-surface-1 text-sm text-foreground-primary", className)}
      {...props}
    >
      <header className="flex flex-wrap items-center justify-between gap-2 bg-surface-2 px-3 py-2">
        <h3 id={headingId} className="font-mono text-xs font-bold">
          {title}
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Filter by stream" className="flex flex-wrap gap-0.5 rounded-md bg-surface-3 p-0.5">
            {filters.map((f) => {
              const count = f.value === "all" ? logs.length : logs.filter((l) => l.stream === f.value).length;
              return (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={filter === f.value}
                  onClick={() => setFilter(f.value)}
                  className={cn(
                    "rounded px-2 py-0.5 font-mono text-xs transition-elevation",
                    "focus-visible:outline-2 focus-visible:outline-interactive-focus",
                    filter === f.value ? "bg-action text-action-fg" : "text-foreground-primary hover:bg-surface-4"
                  )}
                >
                  {f.label} <span aria-hidden="true">{count}</span>
                  <span className="sr-only">, {count} lines</span>
                </button>
              );
            })}
          </div>
          {onClear && (
            <Button size="sm" variant="ghost" onClick={onClear} className="h-7 px-2 text-xs hover:bg-surface-3 active:bg-surface-4">
              Clear<span className="sr-only"> {title}</span>
            </Button>
          )}
        </div>
      </header>

      <div className="relative">
        <div
          ref={outputRef}
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          aria-label={`${title} output`}
          // Scrollable regions must be reachable by keyboard.
          tabIndex={0}
          onScroll={handleScroll}
          style={{ maxHeight }}
          className="overflow-y-auto border-t border-surface-3 py-2 font-mono text-xs leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-interactive-focus"
        >
          {visible.length ? (
            visible.map((log) => {
              const meta = streamMeta[log.stream];
              return (
                <div key={log.id} data-stream={log.stream} className={cn("flex gap-2 px-3", meta.className)}>
                  <time
                    dateTime={log.timestamp.toISOString()}
                    suppressHydrationWarning
                    className={cn("shrink-0", log.stream !== "stderr" && "text-foreground-secondary")}
                  >
                    {formatTime(log.timestamp)}
                  </time>
                  <span aria-hidden="true" className="shrink-0 font-semibold">
                    {meta.tag}
                  </span>
                  <span className="min-w-0 whitespace-pre-wrap wrap-anywhere">
                    <span className="sr-only">{meta.srLabel}</span>
                    {log.message}
                  </span>
                </div>
              );
            })
          ) : (
            <p className="px-3 text-foreground-secondary">{logs.length ? "No lines on this stream." : "No output yet."}</p>
          )}
        </div>

        {autoScroll && !isPinned && (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setIsPinned(true)}
            className="absolute right-3 bottom-3 h-7 px-2 text-xs"
          >
            <span aria-hidden="true">↓</span>
            Auto-scroll paused{unseen ? ` · ${unseen} new` : ""}
            <span className="sr-only">. Jump to latest output</span>
          </Button>
        )}
      </div>
    </section>
  );
}
