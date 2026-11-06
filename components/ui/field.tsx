// morph-ds field 412813e4. Its guide is field.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import { CircleAlert } from "lucide-react";
import { motion, useReducedMotionConfig, type HTMLMotionProps } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole } from "@/lib/motion";
import { Icon } from "@/components/ui/icon";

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

/** What a Field tells its parts beyond Base UI's own state: invalid and disabled as set, and how to check it now. */
type FieldContextValue = {
  invalid: boolean;
  disabled: boolean;
  /** Checks the field now and from then on as it's typed in: what submitting a form does. */
  check: () => void;
  /** The checks that have a FieldError of their own; a FieldError with no match covers the rest. */
  matched: Set<ValidityKey>;
};

const FieldContext = React.createContext<FieldContextValue | null>(null);

/** For the field's own parts (Input): the Field around them, or null when there isn't one. */
export function useField() {
  return React.useContext(FieldContext);
}

export type FieldProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** The name its value is submitted under. */
  name?: string;
  /** Marks it invalid from outside, such as an error the server returned. A FieldError with no match then shows. */
  invalid?: boolean;
  /** A check of your own, after the browser's: return the message when it fails, or nothing when it passes. */
  validate?: (value: string) => string | null | undefined | Promise<string | null | undefined>;
  /** When it checks itself: "onBlur" (the default: on leaving the field, then live once an error shows), "onChange" or "onSubmit". */
  validationMode?: "onBlur" | "onChange" | "onSubmit";
  /** Disables the field and everything in it. */
  disabled?: boolean;
  children: React.ReactNode;
};

/** Switches the field to checking as it's typed in once it has failed, so an error clears the moment it's fixed. */
function GoLive({ failed, onFail }: { failed: boolean; onFail: () => void }) {
  React.useEffect(() => {
    if (failed) onFail();
  }, [failed, onFail]);
  return null;
}

/**
 * One field: its label, hint, control and errors, wired together on Base UI's Field. It
 * checks itself on leaving the control, then as it's typed in once an error has shown;
 * submitting a form checks every field (see Input).
 */
export function Field({ name, invalid = false, validate, validationMode = "onBlur", disabled = false, className, children, ...props }: FieldProps) {
  const actions = React.useRef<BaseField.Root.Actions>(null);
  const [live, setLive] = React.useState(false);
  const goLive = React.useCallback(() => setLive(true), []);
  const [matched] = React.useState(() => new Set<ValidityKey>());
  const context = React.useMemo<FieldContextValue>(
    () => ({
      invalid,
      disabled,
      check: () => {
        setLive(true);
        actions.current?.validate();
      },
      matched,
    }),
    [invalid, disabled, matched],
  );

  return (
    <FieldContext value={context}>
      <BaseField.Root
        actionsRef={actions}
        name={name}
        invalid={invalid || undefined}
        disabled={disabled}
        validationMode={live && validationMode === "onBlur" ? "onChange" : validationMode}
        validate={validate && ((value) => validate(value == null ? "" : String(value)))}
        className={cn("flex min-w-0 flex-col gap-related", className)}
        {...props}
      >
        <BaseField.Validity>{(state) => <GoLive failed={state.validity.valid === false} onFail={goLive} />}</BaseField.Validity>
        {children}
      </BaseField.Root>
    </FieldContext>
  );
}

export type FieldLabelProps = Omit<React.ComponentProps<"label">, "className" | "children"> & {
  /** Adds "(optional)". Required fields are not marked. */
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** The field's name, above its control. */
export function FieldLabel({ optional = false, className, children, ...props }: FieldLabelProps) {
  return (
    <BaseField.Label className={cn("text-label-md text-fg-default data-disabled:text-fg-disabled", className)} {...props}>
      {children}
      {optional && <span className="text-body-sm text-fg-secondary"> (optional)</span>}
    </BaseField.Label>
  );
}

export type FieldDescriptionProps = Omit<React.ComponentProps<"p">, "className"> & { className?: string };

/** A hint between the label and the control, read out with it. It stays while an error shows. */
export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return <BaseField.Description className={cn("text-body-sm text-fg-secondary", className)} {...props} />;
}

export type FieldErrorProps = {
  /** The check it's for. With none, it covers any failure no other FieldError names, and the Field's own invalid. */
  match?: ValidityKey;
  /** What to do about it: "Enter an email address like name@example.com." */
  children: React.ReactNode;
};

/**
 * The message under the control while the field fails its check. Its space opens first,
 * then the message follows from the field, fading in; leaving, the message goes first and
 * the space closes once it has gone (motionRole.message). Base UI ties it to the control
 * for screen readers while it shows.
 */
export function FieldError({ match, children }: FieldErrorProps) {
  const field = useField();
  React.useEffect(() => {
    if (!field || !match) return;
    field.matched.add(match);
    return () => void field.matched.delete(match);
  }, [field, match]);
  return (
    <BaseField.Validity>
      {(state) => {
        const failed = state.validity.valid === false && ![...(field?.matched ?? [])].some((key) => state.validity[key]);
        const shown = !field?.disabled && Boolean(match ? state.validity[match] : field?.invalid || failed);
        return <ErrorMessage shown={shown}>{children}</ErrorMessage>;
      }}
    </BaseField.Validity>
  );
}

/**
 * One error's space and words. Arriving, the space opens and the words follow. Leaving, the
 * words fade, then the space closes around them, and only then do they go, so the space
 * shrinks smoothly from its full height.
 */
function ErrorMessage({ shown, children }: { shown: boolean; children: React.ReactNode }) {
  const reduce = useReducedMotionConfig();
  const [present, setPresent] = React.useState(shown);
  const [open, setOpen] = React.useState(shown);
  // An error already there when the field first appears (an error from the server) is simply there; one that arrives later moves in.
  const [arrives, setArrives] = React.useState(!shown);
  if (shown && !present) setPresent(true);
  if (shown && !open) setOpen(true);
  return (
    // The space: it sits against the field's gap, so while closed it takes no room at all.
    <motion.div
      initial={false}
      animate={motionRole.message.space(open, reduce)}
      onAnimationComplete={() => {
        if (open) return;
        setPresent(false);
        setArrives(true);
      }}
      className="-mt-related"
    >
      <div className="pt-related">
        {present && (
          <BaseField.Error
            match
            render={(props) => (
              <motion.div
                {...(props as HTMLMotionProps<"div">)}
                initial={arrives ? motionRole.message.text.initial : false}
                animate={shown ? motionRole.message.text.animate : motionRole.message.text.exit}
                onAnimationComplete={() => {
                  if (!shown) setOpen(false);
                }}
              />
            )}
            className="flex items-start gap-1.5 text-body-sm text-fg-danger"
          >
            <Icon icon={<CircleAlert />} />
            <span>{children}</span>
          </BaseField.Error>
        )}
      </div>
    </motion.div>
  );
}
