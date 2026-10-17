"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export type ApprovalRiskLevel = "low" | "medium" | "high" | "critical";

export interface MutationDiff {
  path: string;
  changeSummary: string;
}

export interface ApprovalCardProps extends Omit<React.ComponentProps<"section">, "children" | "title"> {
  actionId: string;
  title: string;
  description: string;
  riskLevel: ApprovalRiskLevel;
  mutationDiff?: MutationDiff;
  /** After this time the request can no longer be approved or rejected. */
  expiresAt?: Date;
  /** May return a promise; the card shows a submitting state until it settles. */
  onApprove: (actionId: string) => void | Promise<void>;
  onReject: (actionId: string, reason?: string) => void | Promise<void>;
}

const riskMeta: Record<ApprovalRiskLevel, { icon: string; label: string; warning: string; className: string }> = {
  low: {
    icon: "○",
    label: "Low risk",
    warning: "Read-only or easy to undo.",
    className: "bg-success-soft text-success",
  },
  medium: {
    icon: "△",
    label: "Medium risk",
    warning: "Changes state that can be rolled back.",
    className: "bg-info-soft text-info",
  },
  high: {
    icon: "▲",
    label: "High risk",
    warning: "Hard to undo. Review the change before approving.",
    className: "bg-warning-soft text-warning",
  },
  critical: {
    icon: "⚠",
    label: "Critical risk",
    warning: "Irreversible or affects production. Approve only if you are sure.",
    className: "bg-danger-soft text-danger",
  },
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// A one-second clock shared through useSyncExternalStore. The server snapshot
// is null so the countdown only renders after hydration.
function subscribeToClock(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const subscribeToNothing = () => () => {};
const getNowSeconds = () => Math.floor(Date.now() / 1000);
const getServerNow = () => null;

function formatRemaining(ms: number) {
  const total = Math.ceil(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (hours) return `${hours}h ${minutes}m`;
  if (minutes) return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
  return `${seconds}s`;
}

export function ApprovalCard({
  actionId,
  title,
  description,
  riskLevel,
  mutationDiff,
  expiresAt,
  onApprove,
  onReject,
  className,
  onKeyDown,
  onFocus,
  ...props
}: ApprovalCardProps) {
  const [submitting, setSubmitting] = React.useState<"approve" | "reject" | null>(null);
  const [decision, setDecision] = React.useState<"approved" | "rejected" | null>(null);
  const [isRejectOpen, setIsRejectOpen] = React.useState(false);
  const [reason, setReason] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);

  const headingId = React.useId();
  const warningId = React.useId();
  const trapHintId = React.useId();
  const rejectFormId = React.useId();
  const reasonId = React.useId();

  const rejectButtonRef = React.useRef<HTMLButtonElement>(null);
  const reasonRef = React.useRef<HTMLTextAreaElement>(null);
  const outcomeRef = React.useRef<HTMLParagraphElement>(null);
  const trapReleased = React.useRef(false);

  const nowSeconds = React.useSyncExternalStore(
    expiresAt ? subscribeToClock : subscribeToNothing,
    getNowSeconds,
    getServerNow
  );
  const remainingMs = expiresAt && nowSeconds !== null ? expiresAt.getTime() - nowSeconds * 1000 : null;
  const isExpired = remainingMs !== null && remainingMs <= 0;

  const isLocked = submitting !== null || decision !== null || isExpired;
  const trapActive = riskLevel === "critical" && decision === null && !isExpired;
  const meta = riskMeta[riskLevel];

  React.useEffect(() => {
    if (isRejectOpen) reasonRef.current?.focus();
  }, [isRejectOpen]);

  // The buttons that had focus are gone once a decision lands; keep focus in the card.
  React.useEffect(() => {
    if (decision) outcomeRef.current?.focus();
  }, [decision]);

  async function submit(kind: "approve" | "reject") {
    setError(null);
    setSubmitting(kind);
    try {
      if (kind === "approve") await onApprove(actionId);
      else await onReject(actionId, reason.trim() || undefined);
      setDecision(kind === "approve" ? "approved" : "rejected");
    } catch {
      setError("Couldn't submit your decision. Try again.");
    } finally {
      setSubmitting(null);
    }
  }

  function closeRejectForm() {
    setIsRejectOpen(false);
    rejectButtonRef.current?.focus();
  }

  // Lightweight focus trap for critical actions: Tab wraps inside the card once
  // focus is in it. Escape releases it so keyboard users are never stuck.
  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    onKeyDown?.(event);
    if (!trapActive || event.defaultPrevented) return;
    if (event.key === "Escape") {
      trapReleased.current = true;
      return;
    }
    if (event.key !== "Tab" || trapReleased.current) return;
    const focusables = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (el) => !el.closest("[hidden]")
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleFocus(event: React.FocusEvent<HTMLElement>) {
    onFocus?.(event);
    // Re-arm the trap whenever focus comes back in from outside.
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) trapReleased.current = false;
  }

  return (
    <section
      aria-labelledby={headingId}
      aria-describedby={trapActive ? trapHintId : undefined}
      aria-busy={submitting !== null || undefined}
      data-risk={riskLevel}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      className={cn(
        "space-y-3 rounded-lg border bg-surface-1 p-4 text-sm text-foreground-primary",
        riskLevel === "critical" ? "border-2 border-danger" : "border-surface-2",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 id={headingId} className="font-semibold">
          {title}
        </h3>
        <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", meta.className)}>
          <span aria-hidden="true">{meta.icon} </span>
          {meta.label}
        </span>
      </div>

      <p className="text-foreground-secondary">{description}</p>

      {mutationDiff && (
        <div className="rounded bg-surface-2 p-2">
          <p className="text-caption text-foreground-secondary">Change</p>
          <p className="font-mono text-xs font-semibold wrap-anywhere">{mutationDiff.path}</p>
          <p className="mt-1 text-xs">{mutationDiff.changeSummary}</p>
        </div>
      )}

      <p id={warningId} className={cn("flex gap-2 rounded p-2 text-xs", meta.className)}>
        <span aria-hidden="true">{meta.icon}</span>
        <span>
          <strong>{meta.label}:</strong> {meta.warning}
        </span>
      </p>

      {trapActive && (
        <p id={trapHintId} className="sr-only">
          Focus stays in this request until you approve or reject it. Press Escape to move on.
        </p>
      )}

      {expiresAt && remainingMs !== null && decision === null && (
        <p className="text-xs text-foreground-secondary">
          <time dateTime={expiresAt.toISOString()} suppressHydrationWarning>
            {isExpired ? "Expired. This request can no longer be answered." : `Expires in ${formatRemaining(remainingMs)}`}
          </time>
        </p>
      )}

      {decision ? (
        <p ref={outcomeRef} tabIndex={-1} className="flex gap-2 font-medium focus-visible:outline-2 focus-visible:outline-interactive-focus">
          <span aria-hidden="true" className={decision === "approved" ? "text-success" : "text-danger"}>
            {decision === "approved" ? "✓" : "✕"}
          </span>
          <span>
            {decision === "approved" ? "Approved" : "Rejected"}
            {decision === "rejected" && reason.trim() && (
              <span className="font-normal text-foreground-secondary"> — {reason.trim()}</span>
            )}
          </span>
        </p>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={riskLevel === "critical" ? "destructive" : "primary"}
              onClick={() => submit("approve")}
              disabled={isLocked}
              isLoading={submitting === "approve"}
              aria-describedby={warningId}
            >
              {submitting === "approve" ? "Approving…" : "Approve"}
            </Button>
            <Button
              ref={rejectButtonRef}
              size="sm"
              variant="secondary"
              onClick={() => (isRejectOpen ? closeRejectForm() : setIsRejectOpen(true))}
              disabled={isLocked}
              aria-expanded={isRejectOpen}
              aria-controls={rejectFormId}
              aria-describedby={warningId}
            >
              Reject…
            </Button>
          </div>

          <form
            id={rejectFormId}
            hidden={!isRejectOpen}
            onSubmit={(event) => {
              event.preventDefault();
              submit("reject");
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                closeRejectForm();
              }
            }}
            className="space-y-2"
          >
            <label htmlFor={reasonId} className="block text-xs font-medium">
              Reason for rejecting <span className="font-normal text-foreground-secondary">(optional)</span>
            </label>
            <textarea
              ref={reasonRef}
              id={reasonId}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              disabled={isLocked}
              rows={2}
              className="block w-full rounded-md border border-surface-3 bg-surface-2 p-2 text-sm text-foreground-primary placeholder:text-foreground-muted focus-visible:outline-2 focus-visible:outline-interactive-focus"
              placeholder="Tell the agent what to do instead"
            />
            <div className="flex flex-wrap gap-2">
              <Button
                type="submit"
                size="sm"
                variant="destructive"
                disabled={isLocked}
                isLoading={submitting === "reject"}
                aria-describedby={warningId}
              >
                {submitting === "reject" ? "Rejecting…" : "Confirm rejection"}
              </Button>
              <Button size="sm" variant="ghost" onClick={closeRejectForm} disabled={submitting !== null}>
                Cancel
              </Button>
            </div>
          </form>
        </>
      )}

      {error && (
        <p role="alert" className="rounded bg-danger-soft p-2 text-xs text-danger">
          {error}
        </p>
      )}

      <span role="status" className="sr-only">
        {submitting === "approve"
          ? "Submitting approval"
          : submitting === "reject"
            ? "Submitting rejection"
            : decision === "approved"
              ? `${title} approved`
              : decision === "rejected"
                ? `${title} rejected`
                : isExpired
                  ? "This approval request has expired"
                  : ""}
      </span>
    </section>
  );
}
