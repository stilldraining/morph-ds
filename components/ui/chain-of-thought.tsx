"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

export type ReasoningStepStatus = "pending" | "in-progress" | "complete" | "failed";

export interface ReasoningStep {
  id: string;
  label: string;
  status: ReasoningStepStatus;
  durationMs?: number;
  tokensConsumed?: number;
  details?: string;
  subSteps?: ReasoningStep[];
}

export interface ChainOfThoughtProps extends Omit<React.ComponentProps<"section">, "children"> {
  steps: ReasoningStep[];
  isThinking: boolean;
  totalTokens?: number;
  /** Start with every step's details open. Steps can still be collapsed. */
  defaultExpanded?: boolean;
  title?: string;
}

const statusMeta: Record<ReasoningStepStatus, { icon: string; label: string; className: string }> = {
  pending: { icon: "○", label: "Pending", className: "text-foreground-secondary" },
  "in-progress": { icon: "◐", label: "In progress", className: "text-info motion-safe:animate-pulse" },
  complete: { icon: "✓", label: "Complete", className: "text-success" },
  failed: { icon: "✕", label: "Failed", className: "text-danger" },
};

function collectIds(steps: ReasoningStep[], into = new Set<string>()) {
  for (const step of steps) {
    into.add(step.id);
    if (step.subSteps) collectIds(step.subSteps, into);
  }
  return into;
}

export function ChainOfThought({
  steps,
  isThinking,
  totalTokens,
  defaultExpanded = false,
  title = "Agent reasoning",
  className,
  ...props
}: ChainOfThoughtProps) {
  const [expandedIds, setExpandedIds] = React.useState<Set<string>>(() =>
    defaultExpanded ? collectIds(steps) : new Set()
  );
  const [isMainExpanded, setIsMainExpanded] = React.useState(true);
  const listId = React.useId();
  const headingId = React.useId();

  const toggleStep = React.useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <section
      aria-labelledby={headingId}
      aria-busy={isThinking || undefined}
      className={cn("rounded-lg border border-surface-2 bg-surface-1 p-4 text-sm text-foreground-primary", className)}
      {...props}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 id={headingId} className="font-semibold">
            <button
              type="button"
              onClick={() => setIsMainExpanded((open) => !open)}
              aria-expanded={isMainExpanded}
              aria-controls={listId}
              className="flex items-center gap-1.5 rounded focus-visible:outline-2 focus-visible:outline-interactive-focus"
            >
              <span aria-hidden="true" className={cn("transition-transform duration-150 ease-out-smooth", isMainExpanded && "rotate-90")}>
                ▸
              </span>
              {title}
            </button>
          </h3>
          <span role="status" className="flex items-center gap-1.5 text-xs text-foreground-secondary">
            {isThinking && (
              <>
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inline-flex size-full rounded-full bg-brand-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand-500" />
                </span>
                Thinking…
              </>
            )}
          </span>
        </div>
        {totalTokens != null && (
          <span className="font-mono text-xs text-foreground-secondary">
            {totalTokens.toLocaleString()} tokens
          </span>
        )}
      </div>

      <div id={listId} hidden={!isMainExpanded}>
        <StepList steps={steps} expandedIds={expandedIds} onToggle={toggleStep} />
      </div>
    </section>
  );
}

interface StepListProps {
  steps: ReasoningStep[];
  expandedIds: Set<string>;
  onToggle: (id: string) => void;
}

function StepList({ steps, expandedIds, onToggle }: StepListProps) {
  return (
    <ol className="ml-2 space-y-2 border-l-2 border-surface-3 pl-3">
      {steps.map((step) => (
        <StepItem key={step.id} step={step} expandedIds={expandedIds} onToggle={onToggle} />
      ))}
    </ol>
  );
}

function StepItem({
  step,
  expandedIds,
  onToggle,
}: { step: ReasoningStep } & Omit<StepListProps, "steps">) {
  const panelId = React.useId();
  const hasChildren = !!step.details || !!step.subSteps?.length;
  const isExpanded = hasChildren && expandedIds.has(step.id);
  const meta = statusMeta[step.status];

  const label = (
    <>
      <span aria-hidden="true" className={cn("w-4 shrink-0 text-center", meta.className)}>
        {meta.icon}
      </span>
      <span className="sr-only">{meta.label}: </span>
      <span>{step.label}</span>
    </>
  );

  return (
    <li aria-current={step.status === "in-progress" ? "step" : undefined}>
      <div className="flex items-start justify-between gap-3">
        {hasChildren ? (
          <button
            type="button"
            onClick={() => onToggle(step.id)}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className="flex items-start gap-2 rounded text-left font-medium hover:underline focus-visible:outline-2 focus-visible:outline-interactive-focus"
          >
            {label}
          </button>
        ) : (
          <div className="flex items-start gap-2 font-medium">{label}</div>
        )}
        <div className="flex shrink-0 gap-2 font-mono text-xs text-foreground-secondary">
          {step.durationMs != null && <span>{step.durationMs}ms</span>}
          {step.tokensConsumed != null && (
            <span>
              {step.tokensConsumed.toLocaleString()}
              <span aria-hidden="true">t</span>
              <span className="sr-only"> tokens</span>
            </span>
          )}
        </div>
      </div>

      {hasChildren && (
        <div id={panelId} hidden={!isExpanded} className="mt-1.5 space-y-2">
          {step.details && (
            <p className="rounded bg-surface-2 p-2 font-mono text-xs text-foreground-secondary">
              {step.details}
            </p>
          )}
          {step.subSteps?.length ? (
            <StepList steps={step.subSteps} expandedIds={expandedIds} onToggle={onToggle} />
          ) : null}
        </div>
      )}
    </li>
  );
}
