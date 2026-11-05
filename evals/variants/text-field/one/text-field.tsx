"use client";

// Stand-in for the agent API test (evals/agents.mjs): the one-piece API. Its types are the API;
// it draws plain markup and is not the component that will ship.
import * as React from "react";

import type { IconElement } from "@/components/ui/icon";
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

export type TextFieldSize = "sm" | "md" | "lg";

export type TextFieldProps = Omit<React.ComponentProps<"input">, "size" | "prefix"> & {
  /** Its name, shown above it. Required: every field has one. */
  label: string;
  /** Keeps the label for screen readers only, for a field whose purpose shows otherwise (a search box beside its button). */
  hideLabel?: boolean;
  /** A hint between the label and the field. It stays when an error shows. */
  hint?: string;
  /** Adds "(optional)" to the label; required fields are not marked. */
  optional?: boolean;
  /** The message for each of the browser's checks that can fail: { valueMissing: "Enter your email.", typeMismatch: "…" }. */
  errors?: Partial<Record<ValidityKey, string>>;
  /** An error from outside, such as one the server returned: shown, and the field is invalid until it changes. */
  error?: string;
  /** A check of your own, after the browser's: return the message when it fails, or nothing when it passes. */
  validate?: (value: string) => string | null | undefined | Promise<string | null | undefined>;
  /** When it checks itself: "onBlur" (the default: on leaving the field, then live), "onChange" or "onSubmit". */
  validationMode?: "onBlur" | "onChange" | "onSubmit";
  /** The control height: sm 32, md 40 (the default), lg 48, matching the Button's sizes. */
  size?: TextFieldSize;
  /** An icon before the text, as an element: icon={<Search />}. */
  icon?: IconElement;
  /** Text shown inside the field, before what's typed: "https://". */
  prefix?: string;
  /** Text shown inside the field, after what's typed: "kg". */
  suffix?: string;
  /** One action at the end: a ghost xs icon Button, such as Clear. */
  action?: React.ReactElement;
};

const heights: Record<TextFieldSize, string> = { sm: "h-control-sm", md: "h-control-md", lg: "h-control-lg" };

/** One line of text, with its label, hint and errors. */
export function TextField({ label, hideLabel, hint, optional, error, size = "md", icon, prefix, suffix, action, className, ...props }: TextFieldProps) {
  return (
    <div className={cn("flex flex-col gap-related", className)}>
      <label className={cn("text-label-md text-fg-default", hideLabel && "sr-only")}>
        {label}
        {optional ? <span className="text-fg-tertiary"> (optional)</span> : null}
      </label>
      {hint ? <p className="text-body-sm text-fg-secondary">{hint}</p> : null}
      <div className={cn("flex items-center gap-related rounded-control border border-line-strong bg-surface-2 px-3", heights[size])}>
        {icon}
        {prefix ? <span className="text-body-sm text-fg-tertiary">{prefix}</span> : null}
        <input className="min-w-0 flex-1 bg-transparent text-body-sm text-fg-default outline-none" {...props} />
        {suffix ? <span className="text-body-sm text-fg-tertiary">{suffix}</span> : null}
        {action}
      </div>
      {error ? <p className="text-body-sm text-fg-danger">{error}</p> : null}
    </div>
  );
}
