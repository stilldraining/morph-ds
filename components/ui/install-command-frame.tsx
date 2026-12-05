"use client";

import * as React from "react";
import { Terminal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/cn";
import { motionRole } from "@/lib/motion";
import { choosePackageManager, packageManagers, usePackageManager, type PackageManager } from "@/lib/package-manager";
import { CopyButton } from "@/components/ui/copy-button";
import { Icon } from "@/components/ui/icon";
import { SegmentedControl } from "@/components/ui/segmented-control";

export type InstallCommandFrameProps = {
  /** One highlighted command per package manager, and its plain text to copy. */
  commands: Record<PackageManager, { html: string; text: string }>;
  /** After a copy, a toast says this: where to paste it. */
  copiedNote?: string;
  className?: string;
};

/**
 * The browser side of an install command: the switch, copying, and the new command fading in.
 * Rendered by InstallCommand; use InstallCommand rather than this.
 */
export function InstallCommandFrame({ commands, copiedNote, className }: InstallCommandFrameProps) {
  const manager = usePackageManager();
  const shown = commands[manager];
  return (
    <div className={cn("@container relative overflow-hidden rounded-card border border-line-subtle bg-lift text-fg-default", className)}>
      <div className="flex h-10 items-center gap-2 border-b border-line-subtle pr-1 pl-4 @max-sm:pl-1">
        {/* "Terminal" says where the command goes. In a narrow card it gives way first, so the switch
            and copy always fit: it needs 384px to show whole, and below that it goes, gap and all,
            rather than being cut to "Term…"; the switch then sits 4px in, as copy does. */}
        <span className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden @max-sm:hidden">
          <Icon icon={Terminal} className="text-fg-secondary" />
          <span className="min-w-0 truncate text-code-sm text-fg-secondary">Terminal</span>
        </span>
        {/* Plain: the header is already a bar, so a track inside it would be a box too many. */}
        <SegmentedControl
          plain
          className="ml-auto"
          label="Package manager"
          value={manager}
          onValueChange={choosePackageManager}
          options={packageManagers.map((m) => ({ value: m, label: m }))}
        />
        <CopyButton text={shown.text} what="command" copiedNote={copiedNote} />
      </div>
      {/* A switch crossfades the commands in place: both share one grid cell while the old one fades
          out, so the card keeps its height and nothing around it moves. The first shows at once. */}
      <div className="grid">
        <AnimatePresence initial={false}>
          <motion.div
            key={manager}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={motionRole.fade}
            className="[grid-area:1/1]"
          >
            <div className="code-body" dangerouslySetInnerHTML={{ __html: shown.html }} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
