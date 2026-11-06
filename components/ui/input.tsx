// morph-ds input 10cfa14e. Its guide is input.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import { Eye, EyeOff } from "lucide-react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { useField } from "@/components/ui/field";
import { Icon, type IconElement } from "@/components/ui/icon";

export type InputSize = "sm" | "md" | "lg";

export type InputProps = Omit<React.ComponentProps<"input">, "size" | "prefix"> & {
  /** The control height: sm 32, md 40 (the default), lg 48, matching the Button's sizes. */
  size?: InputSize;
  /**
   * An icon before the text, as an element.
   * @example <Search />
   */
  icon?: IconElement;
  /** Text shown inside the field, before what's typed: "https://". */
  prefix?: string;
  /** Text shown inside the field, after what's typed: "kg". */
  suffix?: string;
  /**
   * One action at the end: a ghost xs icon Button, such as Clear. A password field brings its own.
   * @example <Button variant="ghost" size="xs" icon={<X />} label="Clear" />
   */
  action?: React.ReactElement;
};

/**
 * Each size is a control height, the frame's side padding and the text role, which the
 * icon takes its size from. On touch screens the text is 16px, so phones don't zoom in.
 */
const sizes: Record<InputSize, { box: string; start: string; end: string; text: string }> = {
  sm: { box: "h-control-sm", start: "pl-3", end: "pr-3", text: "text-body-sm" },
  md: { box: "h-control-md", start: "pl-3", end: "pr-3", text: "text-body-sm" },
  lg: { box: "h-control-lg", start: "pl-4", end: "pr-4", text: "text-body-md" },
};

/**
 * One line of text, on Base UI's Field.Control. Put it in a Field with a FieldLabel; on its
 * own it needs aria-label. The frame holds an icon, text before or after, and one action;
 * the focus ring sits on the frame's edge and turns red while the field is invalid.
 *
 * Submitting a form with a field that fails shows the field's own error instead of the
 * browser's bubble, and focuses the first field that fails.
 */
export function Input({ size = "md", icon, prefix, suffix, action, type = "text", className, onInvalid, ref, ...props }: InputProps) {
  const field = useField();
  const input = React.useRef<HTMLInputElement | null>(null);
  const [revealed, setRevealed] = React.useState(false);
  const s = sizes[size];
  const disabled = Boolean(props.disabled || field?.disabled);
  const end =
    action ??
    (type === "password" ? (
      <Button
        variant="ghost"
        size="xs"
        icon={revealed ? <EyeOff /> : <Eye />}
        label={revealed ? "Hide password" : "Show password"}
        disabled={disabled}
        onClick={() => setRevealed((shown) => !shown)}
      />
    ) : null);

  return (
    <div
      // A press on the frame around the text puts the caret in it, as on the text itself.
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          event.preventDefault();
          input.current?.focus();
        }
      }}
      className={cn(
        "field-frame flex w-full min-w-0 cursor-text items-center rounded-control border border-line-strong bg-surface-2 text-fg-default transition-state pointer-coarse:text-body-md",
        "hover:border-line-strong-hover has-[[data-invalid]]:border-line-danger",
        props.readOnly && "border-line-default bg-transparent hover:border-line-default",
        disabled && "cursor-not-allowed border-line-default bg-transparent text-fg-disabled hover:border-line-default",
        s.box,
        s.text,
        s.start,
        end ? "pr-1" : s.end,
        className,
      )}
    >
      {icon && <Icon icon={icon} className={cn("mr-2", disabled ? "text-fg-disabled" : "text-fg-tertiary")} />}
      {prefix && <span className="mr-0.5 shrink-0 text-fg-tertiary select-none">{prefix}</span>}
      <BaseField.Control
        ref={(node: HTMLInputElement | null) => {
          input.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        type={type === "password" && revealed ? "text" : type}
        onInvalid={(event: React.FormEvent<HTMLInputElement>) => {
          onInvalid?.(event);
          // In a Field, the field shows its own error: no browser bubble, and the first field that fails takes focus.
          if (!field || event.defaultPrevented) return;
          event.preventDefault();
          field.check();
          const form = event.currentTarget.form;
          if (form?.querySelector("input:invalid, textarea:invalid, select:invalid") === event.currentTarget) event.currentTarget.focus();
        }}
        className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-tertiary disabled:cursor-not-allowed disabled:placeholder:text-fg-disabled"
        {...props}
      />
      {suffix && <span className="ml-1 shrink-0 text-fg-tertiary select-none">{suffix}</span>}
      {end && <span className="ml-1 flex shrink-0 items-center">{end}</span>}
    </div>
  );
}
