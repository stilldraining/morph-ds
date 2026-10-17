"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

export interface ContextBreakdown {
  systemTokens: number;
  conversationTokens: number;
  memoryTokens: number;
  freeTokens: number;
}

export interface ContextWindowProps extends Omit<React.ComponentProps<"section">, "children"> {
  tokensUsed: number;
  tokenCapacity: number;
  breakdown?: ContextBreakdown;
  /** Usage ratio (0–1) at which the meter switches to a warning. */
  warnThreshold?: number;
  label?: string;
}

const segments = [
  { key: "systemTokens", label: "System prompt", className: "bg-brand-200" },
  { key: "conversationTokens", label: "Conversation", className: "bg-brand-400" },
  { key: "memoryTokens", label: "Memory", className: "bg-brand-600" },
] as const;

export function ContextWindow({
  tokensUsed,
  tokenCapacity,
  breakdown,
  warnThreshold = 0.85,
  label = "Context window",
  className,
  ...props
}: ContextWindowProps) {
  const [showBreakdown, setShowBreakdown] = React.useState(false);
  const labelId = React.useId();
  const breakdownId = React.useId();

  const ratio = tokenCapacity > 0 ? Math.min(tokensUsed / tokenCapacity, 1) : 0;
  const percent = Math.round(ratio * 100);
  const isWarning = ratio >= warnThreshold;
  const pct = (n: number) => (tokenCapacity > 0 ? (n / tokenCapacity) * 100 : 0);

  return (
    <section
      aria-labelledby={labelId}
      className={cn("rounded-lg border border-surface-2 bg-surface-1 p-4 text-foreground-primary", className)}
      {...props}
    >
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
        <h3 id={labelId} className="font-medium">
          {label}
        </h3>
        <span className="font-mono">
          {tokensUsed.toLocaleString()} / {tokenCapacity.toLocaleString()} tokens ({percent}%)
        </span>
      </div>

      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={tokenCapacity}
        aria-valuenow={Math.min(tokensUsed, tokenCapacity)}
        aria-valuetext={`${tokensUsed.toLocaleString()} of ${tokenCapacity.toLocaleString()} tokens used, ${percent}%`}
        className="flex h-2.5 w-full overflow-hidden rounded-full border border-surface-3 bg-surface-2"
      >
        {isWarning ? (
          <div className="h-full bg-danger transition-[width] duration-300" style={{ width: `${percent}%` }} />
        ) : breakdown ? (
          segments.map((s) => (
            <div
              key={s.key}
              className={cn("h-full transition-[width] duration-300", s.className)}
              style={{ width: `${pct(breakdown[s.key])}%` }}
            />
          ))
        ) : (
          <div className="h-full bg-action transition-[width] duration-300" style={{ width: `${percent}%` }} />
        )}
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        {isWarning ? (
          <p className="font-medium text-danger">
            <span aria-hidden="true">⚠ </span>Near capacity — older context may be dropped.
          </p>
        ) : (
          <span />
        )}
        {breakdown && (
          <button
            type="button"
            onClick={() => setShowBreakdown((open) => !open)}
            aria-expanded={showBreakdown}
            aria-controls={breakdownId}
            className="rounded px-1 font-medium underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-interactive-focus"
          >
            {showBreakdown ? "Hide breakdown" : "Show breakdown"}
          </button>
        )}
      </div>

      {breakdown && (
        <dl id={breakdownId} hidden={!showBreakdown} className="mt-2 space-y-1 text-xs">
          {[...segments, { key: "freeTokens", label: "Free", className: "border border-surface-3 bg-surface-2" } as const].map((s) => (
            <div key={s.key} className="flex items-center justify-between gap-2">
              <dt className="flex items-center gap-2">
                <span aria-hidden="true" className={cn("size-2.5 rounded-sm", s.className)} />
                {s.label}
              </dt>
              <dd className="font-mono text-foreground-secondary">{breakdown[s.key].toLocaleString()}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
