import { InstallCommand } from "@/components/ui/install-command";

/** How to install @acme/storage: one command per package manager, and the reader picks theirs. */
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
