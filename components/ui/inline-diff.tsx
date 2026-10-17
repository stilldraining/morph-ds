"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

export type DiffLineType = "add" | "delete" | "neutral";

export interface DiffLine {
  originalLineNumber?: number;
  newLineNumber?: number;
  type: DiffLineType;
  content: string;
}

export type DiffViewMode = "unified" | "split";

export interface InlineDiffProps extends Omit<React.ComponentProps<"section">, "children"> {
  filePath: string;
  /** Shown as a label and exposed as `data-language` for syntax-highlighting hooks. */
  language: string;
  lines: DiffLine[];
  /** Initial view; the user can switch between unified and split. */
  mode?: DiffViewMode;
  onAcceptChange?: () => void;
  onRejectChange?: () => void;
}

const lineStyles: Record<DiffLineType, { prefix: string; srLabel: string; className: string }> = {
  add: { prefix: "+", srLabel: "Added: ", className: "bg-success-soft text-success" },
  delete: { prefix: "-", srLabel: "Removed: ", className: "bg-danger-soft text-danger" },
  neutral: { prefix: " ", srLabel: "", className: "" },
};

type SplitRow = { left?: DiffLine; right?: DiffLine };

/** Pairs each run of deletions with the run of additions that follows it. */
function toSplitRows(lines: DiffLine[]): SplitRow[] {
  const rows: SplitRow[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.type === "neutral") {
      rows.push({ left: line, right: line });
      i++;
      continue;
    }
    const deletes: DiffLine[] = [];
    const adds: DiffLine[] = [];
    while (i < lines.length && lines[i].type === "delete") deletes.push(lines[i++]);
    while (i < lines.length && lines[i].type === "add") adds.push(lines[i++]);
    for (let j = 0; j < Math.max(deletes.length, adds.length); j++) {
      rows.push({ left: deletes[j], right: adds[j] });
    }
  }
  return rows;
}

function Gutter({ value }: { value?: number }) {
  return (
    <span aria-hidden="true" className="w-8 shrink-0 select-none pr-2 text-right text-foreground-muted">
      {value ?? ""}
    </span>
  );
}

function Code({ line }: { line: DiffLine }) {
  const style = lineStyles[line.type];
  return (
    <span className="whitespace-pre">
      {style.srLabel && <span className="sr-only">{style.srLabel}</span>}
      <span aria-hidden="true">{style.prefix} </span>
      {line.content}
    </span>
  );
}

export function InlineDiff({
  filePath,
  language,
  lines,
  mode = "unified",
  onAcceptChange,
  onRejectChange,
  className,
  ...props
}: InlineDiffProps) {
  const [viewMode, setViewMode] = React.useState<DiffViewMode>(mode);
  const headingId = React.useId();
  const splitRows = React.useMemo(() => toSplitRows(lines), [lines]);

  const added = lines.filter((l) => l.type === "add").length;
  const removed = lines.filter((l) => l.type === "delete").length;

  return (
    <section
      aria-labelledby={headingId}
      data-language={language}
      className={cn("overflow-hidden rounded-lg border border-surface-2 bg-surface-1 font-mono text-xs text-foreground-primary", className)}
      {...props}
    >
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-3 bg-surface-2 p-2">
        <div className="flex min-w-0 items-center gap-2">
          <h3 id={headingId} className="truncate font-bold">
            {filePath}
          </h3>
          <span className="rounded bg-surface-3 px-1.5 py-0.5 text-[11px] text-foreground-secondary">
            {language}
          </span>
          <span className="text-foreground-secondary">
            <span className="text-success">+{added}</span> <span className="text-danger">−{removed}</span>
            <span className="sr-only">
              {" "}
              ({added} lines added, {removed} lines removed)
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div role="group" aria-label="Diff view" className="flex rounded border border-surface-3">
            {(["unified", "split"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={viewMode === m}
                onClick={() => setViewMode(m)}
                className={cn(
                  "px-2 py-0.5 capitalize transition-elevation first:rounded-l last:rounded-r focus-visible:outline-2 focus-visible:outline-interactive-focus",
                  viewMode === m ? "bg-action text-action-fg" : "hover:bg-surface-3 active:bg-surface-4"
                )}
              >
                {m}
              </button>
            ))}
          </div>
          {onRejectChange && (
            <button
              type="button"
              onClick={onRejectChange}
              className="rounded bg-surface-3 px-2 py-0.5 font-sans font-medium text-danger transition-elevation hover:bg-surface-4 focus-visible:outline-2 focus-visible:outline-interactive-focus"
            >
              Reject
            </button>
          )}
          {onAcceptChange && (
            <button
              type="button"
              onClick={onAcceptChange}
              className="rounded bg-surface-3 px-2 py-0.5 font-sans font-medium text-success transition-elevation hover:bg-surface-4 focus-visible:outline-2 focus-visible:outline-interactive-focus"
            >
              Accept
            </button>
          )}
        </div>
      </header>

      <div className="overflow-x-auto py-1">
        {viewMode === "unified" ? (
          <div className="min-w-max">
            {lines.map((line, idx) => (
              <div key={idx} className={cn("flex px-1 leading-5", lineStyles[line.type].className)}>
                <Gutter value={line.originalLineNumber} />
                <Gutter value={line.newLineNumber} />
                <Code line={line} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid min-w-max grid-cols-2 divide-x divide-surface-3">
            {(["left", "right"] as const).map((side) => (
              <div key={side} aria-label={side === "left" ? "Original" : "Modified"} role="group">
                {splitRows.map((row, idx) => {
                  const line = row[side];
                  return (
                    <div
                      key={idx}
                      className={cn("flex min-h-5 px-1 leading-5", line && line.type !== "neutral" && lineStyles[line.type].className)}
                    >
                      <Gutter value={side === "left" ? line?.originalLineNumber : line?.newLineNumber} />
                      {line ? <Code line={line} /> : <span aria-hidden="true" />}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
