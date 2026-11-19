import { Code } from "@/components/ui/code";
import { InstallCommand } from "@/components/ui/install-command";

/**
 * How to install @acme/storage: one command for each package manager. The reader's choice
 * is remembered across the page by InstallCommand.
 */
export function InstallStorage() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <InstallCommand
        commands={{
          pnpm: "pnpm add @acme/storage",
          npm: "npm install @acme/storage",
          yarn: "yarn add @acme/storage",
          bun: "bun add @acme/storage",
        }}
        copiedNote="Paste it into your project's terminal."
      />
      <p className="text-body-md text-fg-secondary">
        Then import from <Code>@acme/storage</Code> where you read and write data.
      </p>
    </div>
  );
}
