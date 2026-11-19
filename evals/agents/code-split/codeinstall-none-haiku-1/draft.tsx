import { InstallCommand } from "@/components/ui/install-command";

/**
 * How to install @acme/storage: one install command per package manager. The reader's choice of
 * pnpm, npm, yarn or bun is shared with every other install command on the page.
 */
export function InstallStorage() {
  return (
    <InstallCommand
      commands={{
        pnpm: "pnpm add @acme/storage",
        npm: "npm install @acme/storage",
        yarn: "yarn add @acme/storage",
        bun: "bun add @acme/storage",
      }}
      copiedNote="Paste it into your project's terminal."
    />
  );
}
