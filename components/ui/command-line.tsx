// morph-ds command-line 852a6c7a. Its guide is command-line.md, beside this file: read it before using or changing this component.
"use client";

import { cn } from "@/lib/cn";
import { usePackageManager, type PackageManager } from "@/lib/package-manager";
import { CopyButton } from "@/components/ui/copy-button";
import { Tooltip } from "@/components/ui/tooltip";

type Common = {
  /** A word before the command, such as "Install". Not copied. */
  label?: string;
  /** A tooltip on the command, saying what running it does. */
  hint?: string;
  /**
   * After a copy, a toast says this: where to paste it.
   * @example "Paste it into your project's terminal."
   */
  copiedNote?: string;
  className?: string;
};

export type CommandLineProps =
  | (Common & {
      /** The command, as plain text. */
      command: string;
      commands?: never;
    })
  | (Common & {
      /** An install command per package manager: it shows the one the reader chose on any InstallCommand, and follows a change. */
      commands: Record<PackageManager, string>;
      command?: never;
    });

/**
 * One command to paste into a terminal: a 32px box with "$", the command and copy, trimmed with
 * an ellipsis when narrow (copy still copies all of it). "$" and the label are interface, not
 * the command: the arrow cursor, and a hand-selected command copies without them.
 */
export function CommandLine({ command, commands, label, hint, copiedNote, className }: CommandLineProps) {
  const manager = usePackageManager();
  const shown = commands ? commands[manager] : (command ?? "");
  const content = (
    <span tabIndex={hint ? 0 : undefined} className="inline-flex min-w-0 items-center gap-related rounded-inline outline-none focus-ring">
      {label && <span className="cursor-default text-label-sm text-fg-tertiary select-none">{label}</span>}
      <code className="truncate text-code-sm text-fg-default">
        <span className="cursor-default text-fg-tertiary select-none">$ </span>
        {shown}
      </code>
    </span>
  );
  return (
    <span
      className={cn(
        "inline-flex h-control-sm max-w-full min-w-0 items-center gap-related rounded-control border border-line-subtle bg-lift pl-3 whitespace-nowrap",
        className,
      )}
    >
      {hint ? (
        <Tooltip content={hint} side="bottom" align="start">
          {content}
        </Tooltip>
      ) : (
        content
      )}
      <CopyButton text={shown} what="command" copiedNote={copiedNote} />
    </span>
  );
}
