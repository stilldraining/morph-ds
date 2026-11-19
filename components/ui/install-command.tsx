// morph-ds install-command 9f36e7fb. Its guide is install-command.md, beside this file: read it before using or changing this component.
import { highlight } from "@/lib/highlight";
import type { PackageManager } from "@/lib/package-manager";
import { InstallCommandFrame } from "@/components/ui/install-command-frame";

export type InstallCommandProps = {
  /**
   * The command for each package manager, one string each.
   * @example { pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }
   */
  commands: Record<PackageManager, string>;
  /**
   * After a copy, a toast says this: where to paste it.
   * @example "Paste it into your project's terminal."
   */
  copiedNote?: string;
  className?: string;
};

/**
 * An install command for every package manager: a Terminal card whose header switches between
 * pnpm, npm, yarn and bun, with copy. The choice is shared by every InstallCommand and
 * CommandLine on the page, and remembered between visits. Coloured on the server; a server
 * component.
 */
export async function InstallCommand({ commands, copiedNote, className }: InstallCommandProps) {
  const entries = await Promise.all(
    (Object.entries(commands) as [PackageManager, string][]).map(
      async ([manager, command]) => [manager, { html: await highlight(command, "bash"), text: command }] as const,
    ),
  );
  return (
    <InstallCommandFrame
      commands={Object.fromEntries(entries) as Record<PackageManager, { html: string; text: string }>}
      copiedNote={copiedNote}
      className={className}
    />
  );
}
