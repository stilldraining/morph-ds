"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export type DecisionRiskLevel = "low" | "medium" | "high" | "critical";

export interface PendingDecision {
  id: string;
  timestamp: Date;
  title: string;
  riskLevel: DecisionRiskLevel;
  payloadPreview: string;
}

export interface DecisionInboxProps extends Omit<React.ComponentProps<"section">, "children"> {
  decisions: PendingDecision[];
  onBatchApprove: (ids: string[]) => void;
  onBatchReject: (ids: string[]) => void;
  /** Opens one decision for full review. */
  onSelectDecision: (id: string) => void;
  title?: string;
}

type Filter = "all" | "critical";

const riskMeta: Record<DecisionRiskLevel, { icon: string; label: string; className: string }> = {
  low: { icon: "○", label: "Low", className: "bg-success-soft text-success" },
  medium: { icon: "△", label: "Medium", className: "bg-info-soft text-info" },
  high: { icon: "▲", label: "High", className: "bg-warning-soft text-warning" },
  critical: { icon: "⚠", label: "Critical", className: "bg-danger-soft text-danger" },
};

const timeFormat = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" });

/**
 * Selection uses native checkboxes rather than role="listbox" with
 * aria-multiselectable. Each row also needs its own "Review" button, and
 * listbox options can't contain interactive children. Checkboxes also work
 * the same with every screen reader and need no roving-tabindex code.
 */
export function DecisionInbox({
  decisions,
  onBatchApprove,
  onBatchReject,
  onSelectDecision,
  title = "Pending decisions",
  className,
  ...props
}: DecisionInboxProps) {
  const [filter, setFilter] = React.useState<Filter>("all");
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(() => new Set());
  const [announcement, setAnnouncement] = React.useState("");
  const selectAllRef = React.useRef<HTMLInputElement>(null);
  const baseId = React.useId();
  const headingId = `${baseId}-heading`;
  const criticalNoteId = `${baseId}-critical-note`;

  const criticalCount = decisions.filter((d) => d.riskLevel === "critical").length;
  const visible = filter === "critical" ? decisions.filter((d) => d.riskLevel === "critical") : decisions;
  // Batch actions only ever touch rows the user can see.
  const visibleSelected = visible.filter((d) => selectedIds.has(d.id));
  const allSelected = visible.length > 0 && visibleSelected.length === visible.length;
  const someSelected = visibleSelected.length > 0 && !allSelected;
  const selectedCritical = visibleSelected.filter((d) => d.riskLevel === "critical").length;

  React.useEffect(() => {
    if (selectAllRef.current) selectAllRef.current.indeterminate = someSelected;
  }, [someSelected]);

  function toggle(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const d of visible) {
        if (allSelected) next.delete(d.id);
        else next.add(d.id);
      }
      return next;
    });
  }

  function runBatch(kind: "approve" | "reject") {
    const ids = visibleSelected.map((d) => d.id);
    if (!ids.length) return;
    if (kind === "approve") onBatchApprove(ids);
    else onBatchReject(ids);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => next.delete(id));
      return next;
    });
    setAnnouncement(`${kind === "approve" ? "Approved" : "Rejected"} ${ids.length} decision${ids.length === 1 ? "" : "s"}`);
  }

  const filterButton = (value: Filter, label: string, count: number) => (
    <button
      type="button"
      aria-pressed={filter === value}
      onClick={() => setFilter(value)}
      className={cn(
        "rounded px-2.5 py-1 text-xs font-medium transition-elevation",
        "focus-visible:outline-2 focus-visible:outline-interactive-focus",
        filter === value ? "bg-action text-action-fg" : "text-foreground-primary hover:bg-surface-4"
      )}
    >
      {label} <span className="font-mono">({count})</span>
    </button>
  );

  return (
    <section
      aria-labelledby={headingId}
      className={cn("overflow-hidden rounded-lg border border-surface-2 bg-surface-1 text-sm text-foreground-primary", className)}
      {...props}
    >
      <header className="flex flex-wrap items-center justify-between gap-2 bg-surface-2 p-3">
        <h3 id={headingId} className="font-semibold">
          {title}
        </h3>
        <div role="group" aria-label="Filter decisions" className="flex gap-1 rounded-md bg-surface-3 p-0.5">
          {filterButton("all", "All", decisions.length)}
          {filterButton("critical", "Critical", criticalCount)}
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-2 border-y border-surface-3 px-3 py-2">
        <label className="flex items-center gap-2 text-xs font-medium">
          <input
            ref={selectAllRef}
            type="checkbox"
            checked={allSelected}
            onChange={toggleAll}
            disabled={!visible.length}
            className="size-4 accent-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-interactive-focus"
          />
          {visibleSelected.length ? `${visibleSelected.length} selected` : "Select all"}
        </label>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() => runBatch("approve")}
            disabled={!visibleSelected.length}
            aria-describedby={selectedCritical ? criticalNoteId : undefined}
          >
            Approve{visibleSelected.length ? ` ${visibleSelected.length}` : ""}
            <span className="sr-only"> selected</span>
          </Button>
          <Button size="sm" variant="secondary" onClick={() => runBatch("reject")} disabled={!visibleSelected.length}>
            Reject{visibleSelected.length ? ` ${visibleSelected.length}` : ""}
            <span className="sr-only"> selected</span>
          </Button>
        </div>
        {selectedCritical > 0 && (
          <p id={criticalNoteId} className="w-full text-xs text-danger">
            <span aria-hidden="true">⚠ </span>
            Selection includes {selectedCritical} critical decision{selectedCritical === 1 ? "" : "s"}.
          </p>
        )}
      </div>

      {visible.length ? (
        <ul className="divide-y divide-surface-3">
          {visible.map((d) => {
            const checkboxId = `${baseId}-${d.id}`;
            const previewId = `${baseId}-${d.id}-preview`;
            const meta = riskMeta[d.riskLevel];
            const isSelected = selectedIds.has(d.id);
            return (
              <li key={d.id} className={cn("flex items-start gap-3 p-3", isSelected && "bg-surface-2")}>
                <input
                  id={checkboxId}
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggle(d.id)}
                  aria-describedby={previewId}
                  className="mt-0.5 size-4 shrink-0 accent-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-interactive-focus"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <label htmlFor={checkboxId} className="font-medium">
                      {d.title}
                    </label>
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", meta.className)}>
                      <span aria-hidden="true">{meta.icon} </span>
                      {meta.label}
                      <span className="sr-only"> risk</span>
                    </span>
                  </div>
                  <p id={previewId} className="truncate font-mono text-xs text-foreground-secondary">
                    {d.payloadPreview}
                  </p>
                  <time dateTime={d.timestamp.toISOString()} suppressHydrationWarning className="block text-xs text-foreground-secondary">
                    {timeFormat.format(d.timestamp)}
                  </time>
                </div>
                <Button size="sm" variant="ghost" onClick={() => onSelectDecision(d.id)} className="shrink-0 hover:bg-surface-3 active:bg-surface-4">
                  Review<span className="sr-only"> {d.title}</span>
                </Button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="p-6 text-center text-foreground-secondary">
          {filter === "critical" ? "No critical decisions waiting." : "No decisions waiting."}
        </p>
      )}

      <p role="status" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
