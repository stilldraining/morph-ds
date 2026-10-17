import * as React from "react";

import { cn } from "@/lib/cn";

export type PlanTaskStatus = "queued" | "active" | "completed" | "failed" | "skipped";

export interface PlanTask {
  id: string;
  title: string;
  description?: string;
  status: PlanTaskStatus;
  estimatedDurationMs?: number;
}

export interface AgentPlanProps extends Omit<React.ComponentProps<"section">, "children"> {
  planId: string;
  title: string;
  tasks: PlanTask[];
  /** Index of the task currently running; marked with aria-current="step". */
  currentTaskIndex: number;
  /** When provided, each task renders as a keyboard-operable button. */
  onTaskClick?: (taskId: string) => void;
}

const statusMeta: Record<PlanTaskStatus, { icon: string; label: string; className: string }> = {
  queued: { icon: "○", label: "Queued", className: "bg-surface-3 text-foreground-secondary" },
  active: { icon: "◐", label: "Active", className: "bg-info-soft text-info" },
  completed: { icon: "✓", label: "Completed", className: "bg-success-soft text-success" },
  failed: { icon: "✕", label: "Failed", className: "bg-danger-soft text-danger" },
  skipped: { icon: "–", label: "Skipped", className: "bg-surface-3 text-foreground-secondary" },
};

function formatEstimate(ms: number) {
  if (ms < 1000) return `~${Math.round(ms)}ms`;
  if (ms < 60_000) return `~${Math.round(ms / 1000)}s`;
  return `~${Math.round(ms / 60_000)}m`;
}

export function AgentPlan({
  planId,
  title,
  tasks,
  currentTaskIndex,
  onTaskClick,
  className,
  ...props
}: AgentPlanProps) {
  const headingId = `${planId}-title`;
  const completed = tasks.filter((t) => t.status === "completed").length;

  return (
    <section
      aria-labelledby={headingId}
      data-plan-id={planId}
      className={cn("rounded-lg border border-surface-2 bg-surface-1 p-4 text-foreground-primary", className)}
      {...props}
    >
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h3 id={headingId} className="text-sm font-bold">
          {title}
        </h3>
        <span className="font-mono text-xs text-foreground-secondary">
          {completed}/{tasks.length} done
        </span>
      </div>

      <ol className="space-y-1.5">
        {tasks.map((task, index) => {
          const isCurrent = index === currentTaskIndex;
          const meta = statusMeta[task.status];
          const rowClassName = cn(
            "flex w-full items-start justify-between gap-3 rounded-md border p-2.5 text-left text-xs transition-elevation",
            isCurrent ? "border-action bg-surface-2" : "border-transparent",
            onTaskClick &&
              "cursor-pointer hover:bg-surface-2 active:bg-surface-3 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-interactive-focus"
          );

          const content = (
            <>
              <span className="flex min-w-0 items-start gap-2">
                <span aria-hidden="true" className="font-mono font-bold text-foreground-secondary">
                  {index + 1}.
                </span>
                <span className="min-w-0">
                  <span className="block font-medium">{task.title}</span>
                  {task.description && (
                    <span className="mt-0.5 block text-foreground-secondary">{task.description}</span>
                  )}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                {task.estimatedDurationMs != null && task.status !== "completed" && (
                  <span className="font-mono text-foreground-secondary">
                    <span className="sr-only">Estimated </span>
                    {formatEstimate(task.estimatedDurationMs)}
                  </span>
                )}
                <span className={cn("rounded px-2 py-0.5 font-mono text-[11px] font-medium", meta.className)}>
                  <span aria-hidden="true">{meta.icon} </span>
                  {meta.label}
                </span>
              </span>
            </>
          );

          return (
            <li key={task.id} aria-current={isCurrent ? "step" : undefined}>
              {onTaskClick ? (
                <button type="button" onClick={() => onTaskClick(task.id)} className={rowClassName}>
                  {content}
                </button>
              ) : (
                <div className={rowClassName}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
