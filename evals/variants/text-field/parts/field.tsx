"use client";

// Stand-in for the agent API test (evals/agents.mjs): the parts API, with shadcn's names. Its
// types are the API; it draws plain markup and is not the component that will ship.
import * as React from "react";

import { cn } from "@/lib/cn";

/** Why a field failed the browser's own checks (required, type="email", minLength, pattern…). */
export type ValidityKey =
  | "valueMissing"
  | "typeMismatch"
  | "patternMismatch"
  | "tooShort"
  | "tooLong"
  | "rangeUnderflow"
  | "rangeOverflow"
  | "stepMismatch"
  | "badInput"
  | "customError";

export type FieldProps = {
  /** The name its value is submitted under. */
  name?: string;
  /** Marks it invalid from outside, such as an error the server returned. A FieldError with no match then shows. */
  invalid?: boolean;
  /** A check of your own, after the browser's: return the message when it fails, or nothing when it passes. */
  validate?: (value: string) => string | null | undefined | Promise<string | null | undefined>;
  /** When it checks itself: "onBlur" (the default: on leaving the field, then live), "onChange" or "onSubmit". */
  validationMode?: "onBlur" | "onChange" | "onSubmit";
  disabled?: boolean;
  /** Placement only. */
  className?: string;
  children: React.ReactNode;
};

/** One field: its label, hint, control and errors, wired together. */
export function Field({ name, invalid, disabled, className, children }: FieldProps) {
  return (
    <div data-name={name} data-invalid={invalid || undefined} data-disabled={disabled || undefined} className={cn("flex flex-col gap-related", className)}>
      {children}
    </div>
  );
}

/** The field's name, above it. optional adds "(optional)"; required fields are not marked. */
export function FieldLabel({ optional, children }: { optional?: boolean; children: React.ReactNode }) {
  return (
    <label className="text-label-md text-fg-default">
      {children}
      {optional ? <span className="text-fg-tertiary"> (optional)</span> : null}
    </label>
  );
}

/** A hint between the label and the control. It stays when an error shows. */
export function FieldDescription({ children }: { children: React.ReactNode }) {
  return <p className="text-body-sm text-fg-secondary">{children}</p>;
}

/** The message shown under the control while the field fails: the check named by match, or any failure with no match. */
export function FieldError({ match, children }: { match?: ValidityKey; children: React.ReactNode }) {
  return (
    <p data-match={match} className="text-body-sm text-fg-danger">
      {children}
    </p>
  );
}
