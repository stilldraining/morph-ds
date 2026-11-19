"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import type { LucideProps } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole, timing } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { toast } from "@/components/ui/toast";

/**
 * The copy icon and the tick, layered in one icon's space: they crossfade on the fade role.
 * Handed to Button as its icon, so it takes the Button's size, stroke and colour; the tick
 * keeps its own green.
 */
function CopyGlyph({ copied, className }: LucideProps & { copied: boolean }) {
  return (
    <span aria-hidden className={cn(className, "inline-grid")}>
      <motion.span className="col-start-1 row-start-1 inline-flex" initial={false} animate={{ opacity: copied ? 0 : 1 }} transition={motionRole.fade}>
        <Icon icon={Copy} />
      </motion.span>
      <motion.span
        className="col-start-1 row-start-1 inline-flex text-fg-positive"
        initial={false}
        animate={{ opacity: copied ? 1 : 0 }}
        transition={motionRole.fade}
      >
        <Icon icon={Check} />
      </motion.span>
    </span>
  );
}

export type CopyButtonProps = {
  /** The text it copies. */
  text: string;
  /** What it copies: names the button ("Copy code", "Copy the command") and the toast. */
  what?: "code" | "command";
  /** After a copy, a toast says this: where to paste it. */
  copiedNote?: string;
  /** Hears whether a copy worked. */
  onCopy?: (copied: boolean) => void;
};

/**
 * Copies the text: a ghost Button whose icon crossfades to a tick for a moment, and "Copied" is
 * read out. With copiedNote, a toast says where to paste it. The copy part of CodeBlock,
 * CommandLine and InstallCommand; the component page uses it too.
 */
export function CopyButton({ text, what = "code", copiedNote, onCopy }: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), timing.copied);
    return () => window.clearTimeout(timer);
  }, [copied]);
  // People copy to paste somewhere, so the toast says where.
  const heard = (worked: boolean) => {
    onCopy?.(worked);
    if (!copiedNote) return;
    if (worked) toast(what === "command" ? "Command copied" : "Code copied", { description: copiedNote });
    else toast.error("Couldn't copy", { description: "The browser blocked the clipboard here." });
  };
  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        label={what === "command" ? "Copy the command" : "Copy code"}
        icon={<CopyGlyph copied={copied} />}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            heard(true);
          } catch {
            setCopied(false);
            heard(false);
          }
        }}
      />
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}
