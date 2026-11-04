```tsx
"use client";

// Decided: removal cannot be undone, so the first press asks for confirmation
// in place and the second press calls onRemove. Cancel takes focus, so Enter
// alone cannot remove anyone. Escape and Cancel both return focus to the trigger.
// Decided: the design system's Button API is not in view here, so the controls are
// plain buttons styled with Tailwind. Swap in the system Button when wiring up.
// Decided: reduced motion keeps the short opacity fade and drops the slide.

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { UserMinus } from "lucide-react";

export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  const [confirming, setConfirming] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const slide = reduceMotion ? 0 : 4;
  const transition = { duration: reduceMotion ? 0 : 0.15, ease: "easeOut" as const };

  function cancel() {
    setConfirming(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  return (
    <div className="flex items-center justify-end">
      <AnimatePresence initial={false}>
        {confirming ? (
          <motion.div
            key="confirm"
            role="group"
            aria-label={`Confirm removing ${name}`}
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: slide }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: slide }}
            transition={transition}
            onKeyDown={(event) => {
              if (event.key === "Escape") cancel();
            }}
          >
            <span className="text-sm text-neutral-600">
              Remove {name}? This cannot be undone.
            </span>
            <button
              type="button"
              autoFocus
              onClick={cancel}
              className="h-8 rounded-md border border-neutral-300 px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onRemove}
              className="h-8 rounded-md bg-red-600 px-3 text-sm font-medium text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              Remove
            </button>
          </motion.div>
        ) : (
          <motion.button
            key="trigger"
            ref={triggerRef}
            type="button"
            aria-label={`Remove ${name}`}
            title={`Remove ${name}`}
            onClick={() => setConfirming(true)}
            className="inline-flex size-8 items-center justify-center rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
          >
            <UserMinus aria-hidden="true" className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
```
